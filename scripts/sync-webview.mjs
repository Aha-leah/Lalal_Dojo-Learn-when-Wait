import { promises as fs } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sourceDir = path.resolve(root, '..', 'lalal-dojo', 'dist');
const destDir = path.resolve(root, 'out', 'webview');

const exists = async (p) => {
  try {
    await fs.stat(p);
    return true;
  } catch {
    return false;
  }
};

if (!(await exists(sourceDir))) {
  throw new Error(`Missing webview build directory: ${sourceDir}`);
}

await fs.rm(destDir, { recursive: true, force: true });
await fs.mkdir(destDir, { recursive: true });
await fs.cp(sourceDir, destDir, { recursive: true });

process.stdout.write(`Synced webview: ${sourceDir} -> ${destDir}\n`);

