import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

interface IdeConfig {
  name: string;
  description: string;
  chatSubmit: string[];
  chatCancel: string;
  askCommands: string[];
  diagnosticPattern: string;
}

interface IdeConfigs {
  [key: string]: IdeConfig;
}

export function activate(context: vscode.ExtensionContext) {
  console.log('Lalal Dojo is active!');
  
  // 加载 IDE 配置
  const ideConfigPath = path.join(context.extensionPath, 'src', 'ide-config.json');
  let ideConfigs: IdeConfigs = {};
  let currentIde: string = 'trae'; // 默认使用 Trae
  
  try {
    const configContent = fs.readFileSync(ideConfigPath, 'utf-8');
    ideConfigs = JSON.parse(configContent);
  } catch (err) {
    console.error('Failed to load IDE config:', err);
  }
  
  // 获取当前 IDE 配置
  const getCurrentIdeConfig = (): IdeConfig => {
    return ideConfigs[currentIde] || ideConfigs.trae || ideConfigs.generic;
  };
  
  // 设置当前 IDE
  const setCurrentIde = async (ide: string) => {
    if (ideConfigs[ide]) {
      currentIde = ide;
      vscode.window.showInformationMessage(`已切换到 ${ideConfigs[ide].name} 模式`);
    } else {
      vscode.window.showErrorMessage(`不支持的 IDE: ${ide}`);
    }
  };
  
  // 注册切换 IDE 命令
  const switchIdeDisposable = vscode.commands.registerCommand('lalal.switchIde', async () => {
    const ideOptions = Object.keys(ideConfigs).map(key => ({
      label: ideConfigs[key].name,
      description: ideConfigs[key].description,
      key: key
    }));
    
    const selected = await vscode.window.showQuickPick(ideOptions, {
      placeHolder: '选择要适配的 IDE'
    });
    
    if (selected) {
      await setCurrentIde(selected.key);
    }
  });
  context.subscriptions.push(switchIdeDisposable);

  const output = vscode.window.createOutputChannel('Lalal');
  context.subscriptions.push(output);

  let currentPanel: vscode.WebviewPanel | undefined = undefined;
  let currentView: vscode.WebviewView | undefined = undefined;
  let beaconWatcher: vscode.FileSystemWatcher | undefined = undefined;
  let panelWebviewReady = false;
  let panelPendingWebviewMessages: unknown[] = [];
  let viewWebviewReady = false;
  let viewPendingWebviewMessages: unknown[] = [];
  const autoDetectEnabled = true;
  let detectedAnyChatDocChange = false;
  let waitingForChatResponse = false;
  let waitingForChatStopTimer: ReturnType<typeof setTimeout> | null = null;
  let autoStopTimer: ReturnType<typeof setTimeout> | null = null;
  let autoActive = false;
  let panelDisposeTimer: ReturnType<typeof setTimeout> | null = null;
  let activeAutoDocUri: string | null = null;
  let activeAutoDocExpiresAt = 0;
  const docBurstStats = new Map<string, { firstAt: number; count: number }>();

  const getWebviewHtml = (webview: vscode.Webview) => {
    const webviewPath = path.join(context.extensionPath, 'out', 'webview', 'index.html');
    if (!fs.existsSync(webviewPath)) {
      return null;
    }

    let htmlContent = fs.readFileSync(webviewPath, 'utf-8');
    const webviewDistPath = vscode.Uri.file(path.join(context.extensionPath, 'out', 'webview'));
    const webviewUri = webview.asWebviewUri(webviewDistPath);

    htmlContent = htmlContent.replace(
      /(src|href)=["']\.\/([^"']+)["']/g,
      (match, attr, url) => {
        return `${attr}="${webviewUri}/${url}"`;
      }
    );

    return htmlContent;
  };

  const postToPanel = (message: unknown) => {
    if (!currentPanel) return;
    if (!panelWebviewReady) {
      panelPendingWebviewMessages.push(message);
      return;
    }
    currentPanel.webview.postMessage(message);
  };

  const postToView = (message: unknown) => {
    if (!currentView) return;
    if (!viewWebviewReady) {
      viewPendingWebviewMessages.push(message);
      return;
    }
    currentView.webview.postMessage(message);
  };

  const postToTargets = (message: unknown) => {
    postToView(message);
    postToPanel(message);
  };

  class LalalSidebarViewProvider implements vscode.WebviewViewProvider {
    resolveWebviewView(webviewView: vscode.WebviewView): void | Thenable<void> {
      output.appendLine('LalalSidebarViewProvider.resolveWebviewView called');
      currentView = webviewView;
      viewWebviewReady = false;
      viewPendingWebviewMessages = [];

      webviewView.webview.options = {
        enableScripts: true,
        localResourceRoots: [vscode.Uri.file(path.join(context.extensionPath, 'out', 'webview'))]
      };

      const loadWebviewContent = () => {
        const htmlContent = getWebviewHtml(webviewView.webview);
        if (!htmlContent) {
          webviewView.webview.html = `<html><body><h3>Lalal</h3><p>Missing webview build: out/webview/index.html</p></body></html>`;
          return;
        }
        webviewView.webview.html = htmlContent;
      };

      // 直接加载内容，不等待数据提供程序
      loadWebviewContent();

      webviewView.webview.onDidReceiveMessage(
        message => {
          const type = (message && typeof message === 'object') ? (message as { type?: unknown }).type : undefined;
          if (type === 'lalalReady') {
            viewWebviewReady = true;
            const pending = viewPendingWebviewMessages;
            viewPendingWebviewMessages = [];
            for (const m of pending) {
              webviewView.webview.postMessage(m);
            }
            return;
          }
          console.log('Message from webview (view):', message);
        },
        undefined,
        context.subscriptions
      );

      webviewView.onDidDispose(
        () => {
          if (currentView === webviewView) {
            currentView = undefined;
          }
          viewWebviewReady = false;
          viewPendingWebviewMessages = [];
        },
        undefined,
        context.subscriptions
      );
    }
  }

  // 注册 WebviewViewProvider，用于侧边栏视图
  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider('lalal.panel', new LalalSidebarViewProvider(), {
      webviewOptions: { retainContextWhenHidden: true }
    })
);

  const ensurePanel = (): { panel: vscode.WebviewPanel | undefined; created: boolean } => {
    if (currentPanel) {
      currentPanel.reveal(vscode.ViewColumn.Beside);
      return { panel: currentPanel, created: false };
    }
    
    currentPanel = vscode.window.createWebviewPanel(
      'lalalDojo',
      'Lalal Dojo',
      vscode.ViewColumn.Beside,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
        localResourceRoots: [vscode.Uri.file(path.join(context.extensionPath, 'out', 'webview'))]
      }
    );
    
    panelWebviewReady = false;
    panelPendingWebviewMessages = [];

    const loadPanelContent = () => {
      try {
        const htmlContent = getWebviewHtml(currentPanel!.webview);
        if (!htmlContent) {
          vscode.window.showErrorMessage(`Lalal Error: Could not find ${path.join(context.extensionPath, 'out', 'webview', 'index.html')}`);
          return;
        }
        currentPanel!.webview.html = htmlContent;
      } catch (err) {
        vscode.window.showErrorMessage(`Lalal Error: ${err}`);
      }
    };

    currentPanel.onDidDispose(
      () => {
        currentPanel = undefined;
        panelWebviewReady = false;
        panelPendingWebviewMessages = [];
      },
      null,
      context.subscriptions
    );

    // 直接加载内容
    loadPanelContent();

    currentPanel!.webview.onDidReceiveMessage(
      message => {
        const type = (message && typeof message === 'object') ? (message as { type?: unknown }).type : undefined;
        if (type === 'lalalReady') {
          panelWebviewReady = true;
          const pending = panelPendingWebviewMessages;
          panelPendingWebviewMessages = [];
          for (const m of pending) {
            currentPanel?.webview.postMessage(m);
          }
          return;
        }
        console.log('Message from webview:', message);
      },
      undefined,
      context.subscriptions
    );

    return { panel: currentPanel, created: true };
  };

  const cancelScheduledDispose = () => {
    if (panelDisposeTimer) {
      clearTimeout(panelDisposeTimer);
      panelDisposeTimer = null;
    }
  };

  const scheduleDispose = (delayMs: number) => {
    cancelScheduledDispose();
    panelDisposeTimer = setTimeout(() => {
      if (!currentPanel) return;
      currentPanel.dispose();
      currentPanel = undefined;
    }, delayMs);
  };

  const startThinking = () => {
    cancelScheduledDispose();
    const { panel } = ensurePanel();
    if (!panel) return;
    postToTargets({ type: 'startThinking' });
  };

  const stopThinking = (opts?: { disposeAfterMs?: number }) => {
    postToTargets({ type: 'stopThinking' });
    if (currentPanel && opts?.disposeAfterMs !== undefined) {
      scheduleDispose(opts.disposeAfterMs);
    }
  };

  // Command: Start Thinking
  const startDisposable = vscode.commands.registerCommand('lalal.start', () => {
    startThinking();
  });

  // Command: Stop Thinking
  const stopDisposable = vscode.commands.registerCommand('lalal.stop', () => {
    if (!currentPanel) {
      vscode.window.showInformationMessage('Lalal Dojo is not running.');
      return;
    }
    stopThinking();
  });

  context.subscriptions.push(startDisposable);
  context.subscriptions.push(stopDisposable);

  const stopWaitingForChat = () => {
    waitingForChatResponse = false;
    vscode.commands.executeCommand('setContext', 'lalal.chatWaiting', false);
    if (waitingForChatStopTimer) {
      clearTimeout(waitingForChatStopTimer);
      waitingForChatStopTimer = null;
    }
  };

  const chatSubmitDisposable = vscode.commands.registerCommand('lalal.chatSubmit', async () => {
    output.show(true);
    output.appendLine('[chatSubmit] triggered');

    const ideConfig = getCurrentIdeConfig();
    const commands = await vscode.commands.getCommands(true);
    const preferred = ideConfig.chatSubmit.length > 0 ? ideConfig.chatSubmit : [
      'workbench.action.chat.submit',
      'workbench.action.chat.submitWithoutDispatching',
      'workbench.action.chat.run.prompt.current',
      'workbench.action.chat.run.prompt'
    ];
    const chosen = preferred.find((c) => commands.includes(c)) ?? null;
    if (!chosen) {
      vscode.window.showWarningMessage(`找不到 ${ideConfig.name} 的可调用 Chat 提交命令。请运行 Lalal: Diagnose 并把输出贴给我。`);
      return;
    }

    waitingForChatResponse = true;
    vscode.commands.executeCommand('setContext', 'lalal.chatWaiting', true);
    startThinking();
    if (waitingForChatStopTimer) clearTimeout(waitingForChatStopTimer);
    waitingForChatStopTimer = setTimeout(() => {
      stopWaitingForChat();
      stopThinking({ disposeAfterMs: 2500 });
    }, 120_000);

    try {
      await vscode.commands.executeCommand(chosen);
      output.appendLine(`[chatSubmit] executed: ${chosen}`);
    } catch (err) {
      output.appendLine(`[chatSubmit] execute failed: ${String(err)}`);
      stopWaitingForChat();
      stopThinking({ disposeAfterMs: 2500 });
      vscode.window.showErrorMessage(`Chat 提交失败：${chosen}`);
    }
  });
  context.subscriptions.push(chatSubmitDisposable);

  const chatCancelDisposable = vscode.commands.registerCommand('lalal.chatCancel', async () => {
    const ideConfig = getCurrentIdeConfig();
    const commands = await vscode.commands.getCommands(true);
    const chosen = ideConfig.chatCancel && commands.includes(ideConfig.chatCancel) ? ideConfig.chatCancel : null;
    stopWaitingForChat();
    stopThinking({ disposeAfterMs: 2500 });
    if (!chosen) return;
    try {
      await vscode.commands.executeCommand(chosen);
    } catch (err) {
      output.appendLine(`[chatCancel] execute failed: ${String(err)}`);
    }
  });
  context.subscriptions.push(chatCancelDisposable);

  const activeEditorDisposable = vscode.window.onDidChangeActiveTextEditor((editor) => {
    if (!waitingForChatResponse) return;
    if (!editor) return;
    stopWaitingForChat();
    stopThinking({ disposeAfterMs: 2500 });
  });
  context.subscriptions.push(activeEditorDisposable);

  const diagnoseDisposable = vscode.commands.registerCommand('lalal.diagnose', async () => {
    output.show(true);
    output.appendLine('--- Lalal Diagnose ---');
    const ideConfig = getCurrentIdeConfig();
    output.appendLine(`当前 IDE: ${ideConfig.name} (${currentIde})`);
    output.appendLine(`IDE 描述: ${ideConfig.description}`);
    output.appendLine(`autoDetectEnabled=${autoDetectEnabled}`);
    output.appendLine(`detectedAnyChatDocChange=${detectedAnyChatDocChange}`);
    output.appendLine(`activeAutoDocUri=${activeAutoDocUri ?? '(none)'}`);
    output.appendLine(`activeAutoDocExpiresAt=${activeAutoDocExpiresAt}`);
    output.appendLine('');
    output.appendLine('--- IDE 配置 ---');
    output.appendLine(`Chat 提交命令: ${JSON.stringify(ideConfig.chatSubmit)}`);
    output.appendLine(`Chat 取消命令: ${ideConfig.chatCancel || '(无)'}`);
    output.appendLine(`Ask 命令: ${JSON.stringify(ideConfig.askCommands)}`);
    output.appendLine(`诊断模式: ${ideConfig.diagnosticPattern}`);
    output.appendLine('');

    const commands = await vscode.commands.getCommands(true);
    const diagnosticPattern = ideConfig.diagnosticPattern;
    const interesting = commands
      .filter((c) => new RegExp(diagnosticPattern, 'i').test(c))
      .sort((a, b) => a.localeCompare(b));

    output.appendLine(`[commands] matched=${interesting.length}`);
    for (const c of interesting) {
      output.appendLine(`- ${c}`);
    }

    const openDocs = vscode.workspace.textDocuments
      .map((d) => ({ uri: d.uri.toString(), scheme: d.uri.scheme, languageId: d.languageId }))
      .sort((a, b) => a.uri.localeCompare(b.uri));
    output.appendLine('');
    output.appendLine(`[textDocuments] count=${openDocs.length}`);
    for (const d of openDocs.slice(0, 50)) {
      output.appendLine(`- ${d.scheme} | ${d.languageId} | ${d.uri}`);
    }
    if (openDocs.length > 50) {
      output.appendLine(`(truncated ${openDocs.length - 50} docs)`);
    }

    output.appendLine('--- End Diagnose ---');
  });
  context.subscriptions.push(diagnoseDisposable);

  const wrappedAskTraeDisposable = vscode.commands.registerCommand('lalal.askTrae', async () => {
    const ideConfig = getCurrentIdeConfig();
    const prompt = await vscode.window.showInputBox({ 
      prompt: `Ask ${ideConfig.name}`, 
      placeHolder: 'Type your question...' 
    });
    if (!prompt) return;

    output.show(true);
    output.appendLine(`[ask${ideConfig.name}] prompt length=${prompt.length}`);

    const commands = await vscode.commands.getCommands(true);
    const preferred = ideConfig.askCommands.length > 0 ? ideConfig.askCommands : [
      'workbench.action.chat.run.prompt.current',
      'workbench.action.chat.run.prompt',
      'workbench.action.openQuickChat'
    ];

    const chosen = preferred.find((c) => commands.includes(c)) ?? null;
    if (!chosen) {
      output.appendLine(`[ask${ideConfig.name}] No supported chat entry command found.`);
      vscode.window.showWarningMessage(`找不到 ${ideConfig.name} 的可调用 Chat 入口命令。请运行 Lalal: Diagnose 并把输出贴给我。`);
      return;
    }

    output.appendLine(`[askTrae] executing command: ${chosen}`);
    startThinking();
    setTimeout(() => {
      stopThinking({ disposeAfterMs: 2500 });
    }, 30_000);

    try {
      if (chosen === 'workbench.action.openQuickChat') {
        await vscode.commands.executeCommand(chosen);
        output.appendLine('[askTrae] quickchat opened. Paste the prompt and press Enter.');
        vscode.window.showInformationMessage('已打开 Quick Chat：请粘贴问题并回车发送（发送期间 Lalal 会陪玩）。');
        return;
      }

      const attempts: Array<unknown[]> = [
        [prompt],
        [{ prompt }],
        [{ input: prompt }],
        [{ text: prompt }]
      ];

      let succeeded = false;
      for (const args of attempts) {
        try {
          await vscode.commands.executeCommand(chosen, ...args);
          succeeded = true;
          break;
        } catch (err) {
          output.appendLine(`[askTrae] attempt failed args=${JSON.stringify(args)} err=${String(err)}`);
        }
      }

      if (!succeeded) {
        vscode.window.showWarningMessage(`Chat 命令调用失败：${chosen}。请运行 Lalal: Diagnose，把输出贴给我。`);
        stopThinking({ disposeAfterMs: 2500 });
      }
    } catch (err) {
      output.appendLine(`[askTrae] execute failed: ${String(err)}`);
      vscode.window.showErrorMessage(`Chat 命令执行失败：${chosen}`);
      stopThinking({ disposeAfterMs: 2500 });
    }
  });
  context.subscriptions.push(wrappedAskTraeDisposable);

  const markAutoThinking = () => {
    if (!autoActive) {
      autoActive = true;
      startThinking();
    }
    if (autoStopTimer) clearTimeout(autoStopTimer);
    autoStopTimer = setTimeout(() => {
      autoActive = false;
      stopThinking({ disposeAfterMs: 2500 });
    }, 1200);
  };

  const shouldTreatAsChatStream = (document: vscode.TextDocument) => {
    const scheme = document.uri.scheme;
    if (scheme === 'file') return false;
    return true;
  };
}
