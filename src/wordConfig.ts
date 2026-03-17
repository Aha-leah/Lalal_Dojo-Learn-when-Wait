export interface WordEntry {
  word: string;
  phonetic?: string;
  translation: string;
  usage?: string;
  usageTrans?: string;
}

export interface WordConfig {
  words: WordEntry[];
  version: string;
  lastUpdated: string;
}

// 默认词库 - 技术词汇 + BBC News常用词汇
export const DEFAULT_WORDS: WordEntry[] = [
  // 技术词汇
  { 
    word: 'GLITCH', 
    phonetic: '/ɡlɪtʃ/', 
    translation: '故障 / Bug', 
    usage: 'A sudden, usually temporary malfunction or irregularity of equipment.',
    usageTrans: '设备突然出现的、通常是暂时的故障或不规则现象。'
  },
  { 
    word: 'LATENCY', 
    phonetic: '/ˈleɪtənsi/', 
    translation: '延迟', 
    usage: 'The delay before a transfer of data begins following an instruction.',
    usageTrans: '指令发出后到数据传输开始前的延迟时间。'
  },
  { 
    word: 'PIXEL', 
    phonetic: '/ˈpɪksəl/', 
    translation: '像素', 
    usage: 'The smallest controllable element of a picture represented on the screen.',
    usageTrans: '屏幕上图像显示的最小可控元素。'
  },
  { 
    word: 'RENDER', 
    phonetic: '/ˈrendər/', 
    translation: '渲染', 
    usage: 'The process of generating a photorealistic or non-photorealistic image.',
    usageTrans: '生成照片级真实或非真实图像的过程。'
  },
  { 
    word: 'SHADER', 
    phonetic: '/ˈʃeɪdər/', 
    translation: '着色器', 
    usage: 'A program used to calculate the appropriate levels of light, darkness, and color.',
    usageTrans: '用于计算光照、阴影和颜色的程序。'
  },
  { 
    word: 'HITBOX', 
    phonetic: '/ˈhɪtbɒks/', 
    translation: '碰撞箱', 
    usage: 'An invisible shape commonly used in video games for real-time collision detection.',
    usageTrans: '视频游戏中用于实时碰撞检测的不可见形状。'
  },
  { 
    word: 'SPAWN', 
    phonetic: '/spɔːn/', 
    translation: '生成 / 刷新', 
    usage: 'The creation of an entity within the game world.',
    usageTrans: '游戏世界中实体的创建过程。'
  },
  { 
    word: 'BUFF', 
    phonetic: '/bʌf/', 
    translation: '增益状态', 
    usage: 'A temporary increase in some power or ability of a game character.',
    usageTrans: '游戏角色某种力量或能力的暂时提升。'
  },
  { 
    word: 'NERF', 
    phonetic: '/nɜːrf/', 
    translation: '削弱', 
    usage: 'To reduce the power or effectiveness of a game element.',
    usageTrans: '降低游戏元素的威力或有效性。'
  },
  { 
    word: 'AGGRO', 
    phonetic: '/ˈæɡroʊ/', 
    translation: '仇恨值', 
    usage: 'The attention of a hostile NPC towards a player.',
    usageTrans: '敌对 NPC 对玩家的仇恨或注意力。'
  },
  // 编程相关词汇
  { 
    word: 'API', 
    phonetic: '/ˌeɪ.piːˈaɪ/', 
    translation: '应用程序接口', 
    usage: 'Application Programming Interface - a set of protocols and tools for building software applications.',
    usageTrans: '应用程序编程接口 - 用于构建软件应用程序的协议和工具集合。'
  },
  { 
    word: 'DEBUG', 
    phonetic: '/diːˈbʌɡ/', 
    translation: '调试', 
    usage: 'The process of finding and fixing errors in computer program code.',
    usageTrans: '查找和修复计算机程序代码中错误的过程。'
  },
  { 
    word: 'FRAMEWORK', 
    phonetic: '/ˈfreɪmwɜːrk/', 
    translation: '框架', 
    usage: 'A software platform used for developing software applications.',
    usageTrans: '用于开发软件应用程序的软件平台。'
  },
  { 
    word: 'ALGORITHM', 
    phonetic: '/ˈælɡərɪðəm/', 
    translation: '算法', 
    usage: 'A process or set of rules to be followed in calculations or other problem-solving operations.',
    usageTrans: '在计算或其他问题解决操作中要遵循的过程或规则集合。'
  },
  { 
    word: 'DATABASE', 
    phonetic: '/ˈdeɪtəbeɪs/', 
    translation: '数据库', 
    usage: 'A structured set of data held in a computer.',
    usageTrans: '存储在计算机中的结构化数据集合。'
  },
  // BBC News 常用词汇
  { 
    word: 'ECONOMY', 
    phonetic: '/ɪˈkɒnəmi/', 
    translation: '经济', 
    usage: 'The system by which goods and services are produced, sold, and bought in a country or region.',
    usageTrans: '在一个国家或地区生产、销售和购买商品和服务的系统。'
  },
  { 
    word: 'POLITICS', 
    phonetic: '/ˈpɒlətɪks/', 
    translation: '政治', 
    usage: 'The activities associated with the governance of a country or area.',
    usageTrans: '与国家或地区治理相关的活动。'
  },
  { 
    word: 'TECHNOLOGY', 
    phonetic: '/tekˈnɒlədʒi/', 
    translation: '技术', 
    usage: 'The application of scientific knowledge for practical purposes.',
    usageTrans: '将科学知识应用于实际目的。'
  },
  { 
    word: 'CLIMATE', 
    phonetic: '/ˈklaɪmət/', 
    translation: '气候', 
    usage: 'The weather conditions prevailing in an area in general or over a long period.',
    usageTrans: '一个地区普遍或长期存在的天气条件。'
  },
  { 
    word: 'GLOBAL', 
    phonetic: '/ˈɡloʊbəl/', 
    translation: '全球的', 
    usage: 'Relating to the whole world; worldwide.',
    usageTrans: '关系到整个世界的；世界范围的。'
  },
  { 
    word: 'MARKET', 
    phonetic: '/ˈmɑːkɪt/', 
    translation: '市场', 
    usage: 'A regular gathering of people for the purchase and sale of provisions, livestock, and other commodities.',
    usageTrans: '人们定期聚集购买和销售食品、牲畜和其他商品的场所。'
  },
  { 
    word: 'DIGITAL', 
    phonetic: '/ˈdɪdʒɪtəl/', 
    translation: '数字的', 
    usage: 'Involving or relating to the use of computer technology.',
    usageTrans: '涉及或与计算机技术的使用有关。'
  },
  { 
    word: 'INNOVATION', 
    phonetic: '/ˌɪnəˈveɪʃən/', 
    translation: '创新', 
    usage: 'The action or process of innovating; a new method, idea, or product.',
    usageTrans: '创新的行为或过程；新的方法、想法或产品。'
  },
  { 
    word: 'SUSTAINABLE', 
    phonetic: '/səˈsteɪnəbəl/', 
    translation: '可持续的', 
    usage: 'Able to be maintained at a certain rate or level.',
    usageTrans: '能够以一定的速度或水平维持。'
  },
  { 
    word: 'SECURITY', 
    phonetic: '/sɪˈkjʊərəti/', 
    translation: '安全', 
    usage: 'The state of being free from danger or threat.',
    usageTrans: '免受危险或威胁的状态。'
  },
  { 
    word: 'HEALTHCARE', 
    phonetic: '/ˈhelθkeə/', 
    translation: '医疗保健', 
    usage: 'The organized provision of medical care to individuals or a community.',
    usageTrans: '向个人或社区提供有组织的医疗服务。'
  },
  { 
    word: 'EDUCATION', 
    phonetic: '/ˌedjʊˈkeɪʃən/', 
    translation: '教育', 
    usage: 'The process of receiving or giving systematic instruction.',
    usageTrans: '接受或给予系统指导的过程。'
  },
  { 
    word: 'ENVIRONMENT', 
    phonetic: '/ɪnˈvaɪrənmənt/', 
    translation: '环境', 
    usage: 'The surroundings or conditions in which a person, animal, or plant lives or operates.',
    usageTrans: '人、动物或植物生活或运作的周围环境或条件。'
  },
  { 
    word: 'GOVERNMENT', 
    phonetic: '/ˈɡʌvənmənt/', 
    translation: '政府', 
    usage: 'The group of people with the authority to govern a country or state.',
    usageTrans: '有权管理国家或州的一群人。'
  },
  { 
    word: 'SOCIETY', 
    phonetic: '/səˈsaɪəti/', 
    translation: '社会', 
    usage: 'The aggregate of people living together in a more or less ordered community.',
    usageTrans: '生活在一个或多或少有序的社区中的人的集合。'
  },
  { 
    word: 'CULTURE', 
    phonetic: '/ˈkʌltʃə/', 
    translation: '文化', 
    usage: 'The ideas, customs, and social behaviour of a particular people or society.',
    usageTrans: '特定民族或社会的思想、习俗和社会行为。'
  },
  { 
    word: 'BUSINESS', 
    phonetic: '/ˈbɪznəs/', 
    translation: '商业', 
    usage: 'A person\'s regular occupation, profession, or trade.',
    usageTrans: '一个人的常规职业、专业或贸易。'
  },
  { 
    word: 'FINANCE', 
    phonetic: '/ˈfaɪnæns/', 
    translation: '金融', 
    usage: 'The management of large amounts of money, especially by governments or large companies.',
    usageTrans: '大量资金的管理，特别是政府或大公司的资金管理。'
  },
  { 
    word: 'INDUSTRY', 
    phonetic: '/ˈɪndəstri/', 
    translation: '工业', 
    usage: 'Economic activity concerned with the processing of raw materials and manufacture of goods in factories.',
    usageTrans: '与在工厂中加工原材料和制造货物有关的经济活动。'
  },
  { 
    word: 'TRADE', 
    phonetic: '/treɪd/', 
    translation: '贸易', 
    usage: 'The action of buying and selling goods and services.',
    usageTrans: '买卖商品和服务的行动。'
  },
  { 
    word: 'INVESTMENT', 
    phonetic: '/ɪnˈvestmənt/', 
    translation: '投资', 
    usage: 'The action or process of investing money for profit.',
    usageTrans: '为利润而投资金钱的行动或过程。'
  },
  { 
    word: 'DEVELOPMENT', 
    phonetic: '/dɪˈveləpmənt/', 
    translation: '发展', 
    usage: 'The process of developing or being developed.',
    usageTrans: '发展或被发展的过程。'
  },
  { 
    word: 'RESEARCH', 
    phonetic: '/rɪˈsɜːtʃ/', 
    translation: '研究', 
    usage: 'The systematic investigation into and study of materials and sources in order to establish facts and reach new conclusions.',
    usageTrans: '对材料和来源进行系统调查和研究，以确定事实并得出新结论。'
  },
  { 
    word: 'ANALYSIS', 
    phonetic: '/əˈnæləsɪs/', 
    translation: '分析', 
    usage: 'Detailed examination of the elements or structure of something.',
    usageTrans: '对某物的元素或结构进行详细检查。'
  },
  { 
    word: 'STRATEGY', 
    phonetic: '/ˈstrætədʒi/', 
    translation: '战略', 
    usage: 'A plan of action designed to achieve a long-term or overall aim.',
    usageTrans: '为实现长期或总体目标而设计的行动计划。'
  },
  { 
    word: 'PERFORMANCE', 
    phonetic: '/pəˈfɔːməns/', 
    translation: '表现', 
    usage: 'The action or process of performing a task or function.',
    usageTrans: '执行任务或职能的行动或过程。'
  },
  { 
    word: 'QUALITY', 
    phonetic: '/ˈkwɒləti/', 
    translation: '质量', 
    usage: 'The standard of something as measured against other things of a similar kind.',
    usageTrans: '通过与同类事物比较来衡量某物的标准。'
  },
  { 
    word: 'EFFICIENCY', 
    phonetic: '/ɪˈfɪʃənsi/', 
    translation: '效率', 
    usage: 'The state or quality of being efficient.',
    usageTrans: '高效的状态或品质。'
  },
  { 
    word: 'PRODUCTIVITY', 
    phonetic: '/ˌprɒdʌkˈtɪvəti/', 
    translation: '生产力', 
    usage: 'The effectiveness of productive effort, especially in industry, as measured in terms of the rate of output per unit of input.',
    usageTrans: '生产努力的有效性，特别是在工业中，以每单位投入的产出率来衡量。'
  },
  { 
    word: 'COMPETITION', 
    phonetic: '/ˌkɒmpəˈtɪʃən/', 
    translation: '竞争', 
    usage: 'The activity or condition of competing.',
    usageTrans: '竞争的活动或状态。'
  },
  { 
    word: 'COLLABORATION', 
    phonetic: '/kəˌlæbəˈreɪʃən/', 
    translation: '合作', 
    usage: 'The action of working with someone to produce something.',
    usageTrans: '与某人合作生产某物的行动。'
  },
  { 
    word: 'COMMUNICATION', 
    phonetic: '/kəˌmjuːnɪˈkeɪʃən/', 
    translation: '沟通', 
    usage: 'The imparting or exchanging of information by speaking, writing, or using some other medium.',
    usageTrans: '通过说话、写作或使用其他媒介传递或交换信息。'
  },
  { 
    word: 'INFORMATION', 
    phonetic: '/ˌɪnfəˈmeɪʃən/', 
    translation: '信息', 
    usage: 'Facts provided or learned about something or someone.',
    usageTrans: '关于某事或某人的提供或学习的事实。'
  },
  { 
    word: 'KNOWLEDGE', 
    phonetic: '/ˈnɒlɪdʒ/', 
    translation: '知识', 
    usage: 'Facts, information, and skills acquired through experience or education.',
    usageTrans: '通过经验或教育获得的事实、信息和技能。'
  },
  { 
    word: 'EXPERTISE', 
    phonetic: '/ˌekspɜːˈtiːz/', 
    translation: '专业知识', 
    usage: 'Expert skill or knowledge in a particular field.',
    usageTrans: '在特定领域的专家技能或知识。'
  },
  { 
    word: 'SOLUTION', 
    phonetic: '/səˈluːʃən/', 
    translation: '解决方案', 
    usage: 'A means of solving a problem or dealing with a difficult situation.',
    usageTrans: '解决问题或处理困难情况的方法。'
  },
  { 
    word: 'CHALLENGE', 
    phonetic: '/ˈtʃælɪndʒ/', 
    translation: '挑战', 
    usage: 'A task or situation that tests someone\'s abilities.',
    usageTrans: '测试某人能力的任务或情况。'
  },
  { 
    word: 'OPPORTUNITY', 
    phonetic: '/ˌɒpəˈtjuːnəti/', 
    translation: '机会', 
    usage: 'A set of circumstances that makes it possible to do something.',
    usageTrans: '使做某事成为可能的一组情况。'
  },
  { 
    word: 'POTENTIAL', 
    phonetic: '/pəˈtenʃəl/', 
    translation: '潜力', 
    usage: 'Having or showing the capacity to become or develop into something in the future.',
    usageTrans: '具有或显示未来成为或发展成某事的能力。'
  },
  { 
    word: 'GROWTH', 
    phonetic: '/ɡroʊθ/', 
    translation: '增长', 
    usage: 'The process of increasing in size, amount, or degree.',
    usageTrans: '在大小、数量或程度上增加的过程。'
  },
  { 
    word: 'PROGRESS', 
    phonetic: '/ˈprəʊɡres/', 
    translation: '进步', 
    usage: 'Forward or onward movement towards a destination.',
    usageTrans: '向目的地前进或向前移动。'
  },
  { 
    word: 'SUCCESS', 
    phonetic: '/səkˈses/', 
    translation: '成功', 
    usage: 'The accomplishment of an aim or purpose.',
    usageTrans: '实现目标或目的。'
  },
  { 
    word: 'ACHIEVEMENT', 
    phonetic: '/əˈtʃiːvmənt/', 
    translation: '成就', 
    usage: 'A thing done successfully with effort, skill, or courage.',
    usageTrans: '通过努力、技能或勇气成功完成的事情。'
  },
  { 
    word: 'IMPACT', 
    phonetic: '/ˈɪmpækt/', 
    translation: '影响', 
    usage: 'The action of one object coming forcibly into contact with another.',
    usageTrans: '一个物体强行接触另一个物体的动作。'
  },
  { 
    word: 'CHANGE', 
    phonetic: '/tʃeɪndʒ/', 
    translation: '变化', 
    usage: 'The act or instance of making or becoming different.',
    usageTrans: '使或变得不同的行为或实例。'
  },
  { 
    word: 'ADAPTATION', 
    phonetic: '/ˌædæpˈteɪʃən/', 
    translation: '适应', 
    usage: 'The action or process of adapting or being adapted.',
    usageTrans: '适应或被适应的行动或过程。'
  },
  { 
    word: 'EVOLUTION', 
    phonetic: '/ˌiːvəˈluːʃən/', 
    translation: '进化', 
    usage: 'The gradual development of something.',
    usageTrans: '某物的逐渐发展。'
  },
  { 
    word: 'TRANSFORMATION', 
    phonetic: '/ˌtrænsfəˈmeɪʃən/', 
    translation: '转型', 
    usage: 'A marked change in form, nature, or appearance.',
    usageTrans: '在形式、性质或外观上的明显变化。'
  },
  { 
    word: 'REVOLUTION', 
    phonetic: '/ˌrevəˈluːʃən/', 
    translation: '革命', 
    usage: 'A forcible overthrow of a government or social order in favor of a new system.',
    usageTrans: '用武力推翻政府或社会秩序以支持新制度。'
  },
  { 
    word: 'CRISIS', 
    phonetic: '/ˈkraɪsɪs/', 
    translation: '危机', 
    usage: 'A time of intense difficulty or danger.',
    usageTrans: '极度困难或危险的时期。'
  },
  { 
    word: 'EMERGENCY', 
    phonetic: '/ɪˈmɜːdʒənsi/', 
    translation: '紧急情况', 
    usage: 'A serious, unexpected, and often dangerous situation requiring immediate action.',
    usageTrans: '需要立即行动的严重、意外且常常危险的情况。'
  },
  { 
    word: 'RESPONSE', 
    phonetic: '/rɪˈspɒns/', 
    translation: '回应', 
    usage: 'A reaction to something.',
    usageTrans: '对某事的反应。'
  },
  { 
    word: 'RECOVERY', 
    phonetic: '/rɪˈkʌvəri/', 
    translation: '恢复', 
    usage: 'A return to a normal state of health, mind, or strength.',
    usageTrans: '恢复到正常的健康、精神或力量状态。'
  },
  { 
    word: 'RESILIENCE', 
    phonetic: '/rɪˈzɪliəns/', 
    translation: '韧性', 
    usage: 'The capacity to recover quickly from difficulties.',
    usageTrans: '从困难中快速恢复的能力。'
  },
  { 
    word: 'STABILITY', 
    phonetic: '/stəˈbɪləti/', 
    translation: '稳定性', 
    usage: 'The state of being stable.',
    usageTrans: '稳定的状态。'
  },
  { 
    word: 'BALANCE', 
    phonetic: '/ˈbæləns/', 
    translation: '平衡', 
    usage: 'An even distribution of weight enabling someone or something to remain upright and steady.',
    usageTrans: '重量的均匀分布，使某人或某物能够保持直立和稳定。'
  },
  { 
    word: 'HARMONY', 
    phonetic: '/ˈhɑːməni/', 
    translation: '和谐', 
    usage: 'The quality of forming a pleasing and consistent whole.',
    usageTrans: '形成令人愉悦和一致的整体的品质。'
  },
  { 
    word: 'INTEGRITY', 
    phonetic: '/ɪnˈteɡrəti/', 
    translation: '完整性', 
    usage: 'The quality of being honest and having strong moral principles.',
    usageTrans: '诚实和具有强烈道德原则的品质。'
  },
  { 
    word: 'ETHICS', 
    phonetic: '/ˈeθɪks/', 
    translation: '道德', 
    usage: 'Moral principles that govern a person\'s behavior or the conducting of an activity.',
    usageTrans: '支配一个人行为或进行活动的道德原则。'
  },
  { 
    word: 'RESPONSIBILITY', 
    phonetic: '/rɪˌspɒnsəˈbɪləti/', 
    translation: '责任', 
    usage: 'The state or fact of having a duty to deal with something.',
    usageTrans: '有责任处理某事的状态或事实。'
  },
  { 
    word: 'ACCOUNTABILITY', 
    phonetic: '/əˌkaʊntəˈbɪləti/', 
    translation: '问责制', 
    usage: 'The fact or condition of being accountable; responsibility.',
    usageTrans: '对某事负责的事实或条件；责任。'
  },
  { 
    word: 'TRANSPARENCY', 
    phonetic: '/trænsˈpærənsi/', 
    translation: '透明度', 
    usage: 'The quality of being easy to perceive or detect.',
    usageTrans: '容易感知或检测的品质。'
  },
  { 
    word: 'TRUST', 
    phonetic: '/trʌst/', 
    translation: '信任', 
    usage: 'Firm belief in the reliability, truth, or ability of someone or something.',
    usageTrans: '对某人或某物的可靠性、真实性或能力的坚定信念。'
  },
  { 
    word: 'CONFIDENCE', 
    phonetic: '/ˈkɒnfɪdəns/', 
    translation: '信心', 
    usage: 'The feeling or belief that one can rely on someone or something.',
    usageTrans: '一个人可以依赖某人或某物的感觉或信念。'
  },
  { 
    word: 'COURAGE', 
    phonetic: '/ˈkʌrɪdʒ/', 
    translation: '勇气', 
    usage: 'The ability to do something that frightens one.',
    usageTrans: '做某件令人恐惧的事情的能力。'
  },
  { 
    word: 'DETERMINATION', 
    phonetic: '/dɪˌtɜːmɪˈneɪʃən/', 
    translation: '决心', 
    usage: 'The quality of being determined; firmness of purpose.',
    usageTrans: '坚决的品质；目的的坚定性。'
  },
  { 
    word: 'COMMITMENT', 
    phonetic: '/kəˈmɪtmənt/', 
    translation: '承诺', 
    usage: 'The state or quality of being dedicated to a person, cause, or activity.',
    usageTrans: '致力于一个人、事业或活动的状态或品质。'
  },
  { 
    word: 'DEDICATION', 
    phonetic: '/ˌdedɪˈkeɪʃən/', 
    translation: '奉献', 
    usage: 'The quality of being dedicated or committed to a task or purpose.',
    usageTrans: '致力于任务或目的的品质。'
  },
  { 
    word: 'PASSION', 
    phonetic: '/ˈpæʃən/', 
    translation: '激情', 
    usage: 'Strong and barely controllable emotion.',
    usageTrans: '强烈且几乎无法控制的情感。'
  },
  { 
    word: 'INSPIRATION', 
    phonetic: '/ˌɪnspəˈreɪʃən/', 
    translation: '灵感', 
    usage: 'The process of being mentally stimulated to do or feel something.',
    usageTrans: '在精神上受到刺激去做或感受某事的过程。'
  },
  { 
    word: 'CREATIVITY', 
    phonetic: '/ˌkriːeɪˈtɪvəti/', 
    translation: '创造力', 
    usage: 'The use of imagination or original ideas to create something.',
    usageTrans: '使用想象力或原创想法来创造某物。'
  },
  { 
    word: 'IMAGINATION', 
    phonetic: '/ɪˌmædʒɪˈneɪʃən/', 
    translation: '想象力', 
    usage: 'The faculty or action of forming new ideas, or images or concepts of external objects not present to the senses.',
    usageTrans: '形成新想法，或不在感官范围内的外部物体的图像或概念的能力或行动。'
  },
  { 
    word: 'VISION', 
    phonetic: '/ˈvɪʒən/', 
    translation: '愿景', 
    usage: 'The ability to think about or plan the future with imagination or wisdom.',
    usageTrans: '用想象力或智慧思考或规划未来的能力。'
  },
  { 
    word: 'DREAM', 
    phonetic: '/driːm/', 
    translation: '梦想', 
    usage: 'A cherished aspiration; ambition.',
    usageTrans: '珍视的愿望；野心。'
  },
  { 
    word: 'HOPE', 
    phonetic: '/həʊp/', 
    translation: '希望', 
    usage: 'A feeling of expectation and desire for a particular thing to happen.',
    usageTrans: '对特定事情发生的期望和渴望的感觉。'
  },
  { 
    word: 'OPTIMISM', 
    phonetic: '/ˈɒptɪmɪzəm/', 
    translation: '乐观', 
    usage: 'Hopefulness and confidence about the future or the successful outcome of something.',
    usageTrans: '对未来或某事成功结局的希望和信心。'
  },
  { 
    word: 'POSITIVITY', 
    phonetic: '/ˌpɒzəˈtɪvəti/', 
    translation: '积极性', 
    usage: 'The practice of being or tendency to be positive or optimistic in attitude.',
    usageTrans: '在态度上积极或乐观的实践或倾向。'
  },
  { 
    word: 'GRATITUDE', 
    phonetic: '/ˈɡrætɪtjuːd/', 
    translation: '感激', 
    usage: 'The quality of being thankful; readiness to show appreciation.',
    usageTrans: '感激的品质；准备表示欣赏。'
  },
  { 
    word: 'APPRECIATION', 
    phonetic: '/əˌpriːʃiˈeɪʃən/', 
    translation: '欣赏', 
    usage: 'Recognition and enjoyment of the good qualities of someone or something.',
    usageTrans: '对某人或某物良好品质的认可和享受。'
  },
  { 
    word: 'RESPECT', 
    phonetic: '/rɪˈspekt/', 
    translation: '尊重', 
    usage: 'A feeling of deep admiration for someone or something elicited by their abilities, qualities, or achievements.',
    usageTrans: '因某人的能力、品质或成就而产生的深深钦佩感。'
  },
  { 
    word: 'EMPATHY', 
    phonetic: '/ˈempəθi/', 
    translation: '同理心', 
    usage: 'The ability to understand and share the feelings of another.',
    usageTrans: '理解和分享他人感受的能力。'
  },
  { 
    word: 'COMPASSION', 
    phonetic: '/kəmˈpæʃən/', 
    translation: '同情心', 
    usage: 'Sympathetic pity and concern for the sufferings or misfortunes of others.',
    usageTrans: '对他人痛苦或不幸的同情怜悯和关心。'
  },
  { 
    word: 'KINDNESS', 
    phonetic: '/ˈkaɪndnəs/', 
    translation: '善良', 
    usage: 'The quality of being friendly, generous, and considerate.',
    usageTrans: '友好、慷慨和体贴的品质。'
  },
  { 
    word: 'GENEROSITY', 
    phonetic: '/dʒenəˈrɒsəti/', 
    translation: '慷慨', 
    usage: 'The quality of being kind and generous.',
    usageTrans: '善良和慷慨的品质。'
  },
  { 
    word: 'FRIENDSHIP', 
    phonetic: '/ˈfrendʃɪp/', 
    translation: '友谊', 
    usage: 'The emotions or conduct of friends; the state of being friends.',
    usageTrans: '朋友的情感或行为；朋友关系的状态。'
  },
  { 
    word: 'COMMUNITY', 
    phonetic: '/kəˈmjuːnəti/', 
    translation: '社区', 
    usage: 'A group of people living in the same place or having a particular characteristic in common.',
    usageTrans: '生活在同一地方或具有特定共同特征的一群人。'
  },
  { 
    word: 'BELONGING', 
    phonetic: '/bɪˈlɒŋɪŋ/', 
    translation: '归属感', 
    usage: 'The feeling of being secure and accepted within a group.',
    usageTrans: '在一个群体内感到安全和被接受的感觉。'
  },
  { 
    word: 'CONNECTION', 
    phonetic: '/kəˈnekʃən/', 
    translation: '连接', 
    usage: 'A relationship in which a person or thing is linked or associated with something else.',
    usageTrans: '一个人或事物与另一事物相关联的关系。'
  },
  { 
    word: 'RELATIONSHIP', 
    phonetic: '/rɪˈleɪʃənʃɪp/', 
    translation: '关系', 
    usage: 'The way in which two or more concepts, objects, or people are connected.',
    usageTrans: '两个或多个概念、对象或人连接的方式。'
  },
  { 
    word: 'PARTNERSHIP', 
    phonetic: '/ˈpɑːtnəʃɪp/', 
    translation: '伙伴关系', 
    usage: 'An association in which two or more parties work together as partners.',
    usageTrans: '两个或多个方作为伙伴一起合作的协会。'
  },
  { 
    word: 'TEAMWORK', 
    phonetic: '/ˈtiːmwɜːk/', 
    translation: '团队合作', 
    usage: 'The combined action of a group, especially when effective and efficient.',
    usageTrans: '群体的联合行动，特别是在有效和高效时。'
  },
  { 
    word: 'LEADERSHIP', 
    phonetic: '/ˈliːdəʃɪp/', 
    translation: '领导力', 
    usage: 'The action of leading a group of people or an organization.',
    usageTrans: '领导一群人或一个组织的行动。'
  },
  { 
    word: 'AUTHORITY', 
    phonetic: '/ɔːˈθɒrəti/', 
    translation: '权威', 
    usage: 'The power or right to give orders, make decisions, and enforce obedience.',
    usageTrans: '下达命令、做出决定和强制服从的权力或权利。'
  },
  { 
    word: 'POWER', 
    phonetic: '/ˈpaʊə/', 
    translation: '权力', 
    usage: 'The ability or capacity to do something or act in a particular way.',
    usageTrans: '做某事或以特定方式行动的能力或容量。'
  },
  { 
    word: 'INFLUENCE', 
    phonetic: '/ˈɪnfluəns/', 
    translation: '影响力', 
    usage: 'The capacity to have an effect on the character, development, or behavior of someone or something.',
    usageTrans: '对某人或某物的性格、发展或行为产生影响的能力。'
  },
  { 
    word: 'CONTROL', 
    phonetic: '/kənˈtrəʊl/', 
    translation: '控制', 
    usage: 'The power to influence or direct people\'s behavior or the course of events.',
    usageTrans: '影响或指导人们行为或事件进程的权力。'
  },
  { 
    word: 'FREEDOM', 
    phonetic: '/ˈfriːdəm/', 
    translation: '自由', 
    usage: 'The power or right to act, speak, or think as one wants.',
    usageTrans: '按照自己的意愿行动、说话或思考的权力或权利。'
  },
  { 
    word: 'LIBERTY', 
    phonetic: '/ˈlɪbəti/', 
    translation: '自由', 
    usage: 'The state of being free within society from oppressive restrictions imposed by authority on one\'s way of life, behavior, or political views.',
    usageTrans: '在社会中免受权威对生活方式、行为或政治观点施加的压迫性限制的自由状态。'
  },
  { 
    word: 'JUSTICE', 
    phonetic: '/ˈdʒʌstɪs/', 
    translation: '正义', 
    usage: 'The quality of being fair and reasonable.',
    usageTrans: '公平和合理的品质。'
  },
  { 
    word: 'EQUALITY', 
    phonetic: '/ɪˈkwɒləti/', 
    translation: '平等', 
    usage: 'The state of being equal, especially in status, rights, and opportunities.',
    usageTrans: '平等的状态，特别是在地位、权利和机会方面。'
  },
  { 
    word: 'FAIRNESS', 
    phonetic: '/ˈfeənəs/', 
    translation: '公平', 
    usage: 'The quality of making judgments that are free from discrimination.',
    usageTrans: '做出不受歧视的判断的品质。'
  },
  { 
    word: 'IMPARTIALITY', 
    phonetic: '/ɪmˌpɑːʃiˈæləti/', 
    translation: '公正', 
    usage: 'Equal treatment of all rivals or disputants; fairness.',
    usageTrans: '对所有对手或争议者的平等对待；公平。'
  },
  { 
    word: 'OBJECTIVITY', 
    phonetic: '/ˌɒbdʒekˈtɪvəti/', 
    translation: '客观性', 
    usage: 'The quality of being objective.',
    usageTrans: '客观的品质。'
  },
  { 
    word: 'TRUTH', 
    phonetic: '/truːθ/', 
    translation: '真相', 
    usage: 'The quality or state of being true.',
    usageTrans: '真实的品质或状态。'
  },
  { 
    word: 'HONESTY', 
    phonetic: '/ˈɒnəsti/', 
    translation: '诚实', 
    usage: 'The quality of being honest.',
    usageTrans: '诚实的品质。'
  },
  { 
    word: 'SINCERITY', 
    phonetic: '/sɪnˈserəti/', 
    translation: '真诚', 
    usage: 'The quality of being free from pretense or deceit.',
    usageTrans: '免受伪装或欺骗的品质。'
  },
  { 
    word: 'AUTHENTICITY', 
    phonetic: '/ˌɔːθenˈtɪsəti/', 
    translation: '真实性', 
    usage: 'The quality of being authentic.',
    usageTrans: '真实的品质。'
  },
  { 
    word: 'CREDIBILITY', 
    phonetic: '/ˌkredəˈbɪləti/', 
    translation: '可信度', 
    usage: 'The quality of being trusted and believed in.',
    usageTrans: '被信任和相信的品质。'
  },
  { 
    word: 'RELIABILITY', 
    phonetic: '/rɪˌlaɪəˈbɪləti/', 
    translation: '可靠性', 
    usage: 'The quality of being reliable or trustworthy.',
    usageTrans: '可靠或可信赖的品质。'
  },
  { 
    word: 'CONSISTENCY', 
    phonetic: '/kənˈsɪstənsi/', 
    translation: '一致性', 
    usage: 'Conformity in the application of something, typically that which is necessary for the sake of logic, accuracy, or fairness.',
    usageTrans: '在应用某物时的一致性，通常是为了逻辑、准确性或公平性所必需的。'
  },
  { 
    word: 'ACCURACY', 
    phonetic: '/ˈækjərəsi/', 
    translation: '准确性', 
    usage: 'The quality or state of being correct or precise.',
    usageTrans: '正确或精确的品质或状态。'
  },
  { 
    word: 'PRECISION', 
    phonetic: '/prɪˈsɪʒən/', 
    translation: '精确性', 
    usage: 'The quality, condition, or fact of being exact and accurate.',
    usageTrans: '精确和准确的品质、条件或事实。'
  },
  { 
    word: 'EXACTNESS', 
    phonetic: '/ɪɡˈzæktnəs/', 
    translation: '确切性', 
    usage: 'The quality of being exact; precision.',
    usageTrans: '确切的品质；精确性。'
  },
  { 
    word: 'PERFECTION', 
    phonetic: '/pəˈfekʃən/', 
    translation: '完美', 
    usage: 'The condition, state, or quality of being free or as free as possible from all flaws or defects.',
    usageTrans: '免于或尽可能免于所有缺陷或缺陷的状况、状态或品质。'
  },
  { 
    word: 'EXCELLENCE', 
    phonetic: '/ˈeksələns/', 
    translation: '卓越', 
    usage: 'The quality of being outstanding or extremely good.',
    usageTrans: '杰出或极其好的品质。'
  },
  { 
    word: 'MASTERY', 
    phonetic: '/ˈmæstəri/', 
    translation: '精通', 
    usage: 'Comprehensive knowledge or skill in a subject or accomplishment.',
    usageTrans: '在主题或成就方面的全面知识或技能。'
  },
  { 
    word: 'EXPERTISE', 
    phonetic: '/ˌekspɜːˈtiːz/', 
    translation: '专长', 
    usage: 'Expert skill or knowledge in a particular field.',
    usageTrans: '在特定领域的专家技能或知识。'
  },
  { 
    word: 'PROFICIENCY', 
    phonetic: '/prəˈfɪʃənsi/', 
    translation: '熟练度', 
    usage: 'A high degree of competence; skill; expertise.',
    usageTrans: '高度的能力；技能；专业知识。'
  },
  { 
    word: 'COMPETENCE', 
    phonetic: '/ˈkɒmpɪtəns/', 
    translation: '能力', 
    usage: 'The ability to do something successfully or efficiently.',
    usageTrans: '成功或高效地做某事的能力。'
  },
  { 
    word: 'CAPABILITY', 
    phonetic: '/ˌkeɪpəˈbɪləti/', 
    translation: '能力', 
    usage: 'The power or ability to do something.',
    usageTrans: '做某事的权力或能力。'
  },
  { 
    word: 'POTENTIAL', 
    phonetic: '/pəˈtenʃəl/', 
    translation: '潜力', 
    usage: 'Having or showing the capacity to become or develop into something in the future.',
    usageTrans: '具有或显示未来成为或发展成某事的能力。'
  },
  { 
    word: 'POSSIBILITY', 
    phonetic: '/ˌpɒsəˈbɪləti/', 
    translation: '可能性', 
    usage: 'A thing that may happen or be the case.',
    usageTrans: '可能发生或可能是事实的事情。'
  },
  { 
    word: 'PROBABILITY', 
    phonetic: '/ˌprɒbəˈbɪləti/', 
    translation: '概率', 
    usage: 'The likelihood of something happening or being the case.',
    usageTrans: '某事发生或成为事实的可能性。'
  },
  { 
    word: 'CERTAINTY', 
    phonetic: '/ˈsɜːtənti/', 
    translation: '确定性', 
    usage: 'The quality of being reliably true.',
    usageTrans: '可靠真实的品质。'
  },
  { 
    word: 'CONFIDENCE', 
    phonetic: '/ˈkɒnfɪdəns/', 
    translation: '信心', 
    usage: 'The feeling or belief that one can rely on someone or something.',
    usageTrans: '一个人可以依赖某人或某物的感觉或信念。'
  },
  { 
    word: 'ASSURANCE', 
    phonetic: '/əˈʃʊərəns/', 
    translation: '保证', 
    usage: 'A positive declaration intended to give confidence; a promise.',
    usageTrans: '旨在给予信心的积极声明；承诺。'
  },
  { 
    word: 'GUARANTEE', 
    phonetic: '/ˌɡærənˈtiː/', 
    translation: '保证', 
    usage: 'A formal promise or assurance that certain conditions will be fulfilled.',
    usageTrans: '将满足某些条件的正式承诺或保证。'
  },
  { 
    word: 'COMMITMENT', 
    phonetic: '/kəˈmɪtmənt/', 
    translation: '承诺', 
    usage: 'The state or quality of being dedicated to a person, cause, or activity.',
    usageTrans: '致力于一个人、事业或活动的状态或品质。'
  },
  { 
    word: 'DEDICATION', 
    phonetic: '/ˌdedɪˈkeɪʃən/', 
    translation: '奉献', 
    usage: 'The quality of being dedicated or committed to a task or purpose.',
    usageTrans: '致力于任务或目的的品质。'
  },
  { 
    word: 'LOYALTY', 
    phonetic: '/ˈlɔɪəlti/', 
    translation: '忠诚', 
    usage: 'The quality of being loyal to someone or something.',
    usageTrans: '对某人或某事忠诚的品质。'
  },
  { 
    word: 'FIDELITY', 
    phonetic: '/fɪˈdeləti/', 
    translation: '忠诚', 
    usage: 'Faithfulness to a person, cause, or belief, demonstrated by continuing loyalty and support.',
    usageTrans: '对一个人、事业或信仰的忠实，通过持续的忠诚和支持来证明。'
  },
  { 
    word: 'DEVOTION', 
    phonetic: '/dɪˈvəʊʃən/', 
    translation: '奉献', 
    usage: 'Love, loyalty, or enthusiasm for a person or activity.',
    usageTrans: '对一个人或活动的爱、忠诚或热情。'
  },
  { 
    word: 'PASSION', 
    phonetic: '/ˈpæʃən/', 
    translation: '激情', 
    usage: 'Strong and barely controllable emotion.',
    usageTrans: '强烈且几乎无法控制的情感。'
  },
  { 
    word: 'ENTHUSIASM', 
    phonetic: '/ɪnˈθjuːziæzəm/', 
    translation: '热情', 
    usage: 'Intense and eager enjoyment, interest, or approval.',
    usageTrans: '强烈和热切的享受、兴趣或批准。'
  },
  { 
    word: 'ZEAL', 
    phonetic: '/ziːl/', 
    translation: '热忱', 
    usage: 'Great energy or enthusiasm in pursuit of a cause or an objective.',
    usageTrans: '在追求事业或目标时的巨大能量或热情。'
  },
  { 
    word: 'VIGOR', 
    phonetic: '/ˈvɪɡə/', 
    translation: '活力', 
    usage: 'Physical strength and good health.',
    usageTrans: '体力和良好的健康。'
  },
  { 
    word: 'VITALITY', 
    phonetic: '/vaɪˈtæləti/', 
    translation: '活力', 
    usage: 'The state of being strong and active; energy.',
    usageTrans: '强壮和活跃的状态；能量。'
  },
  { 
    word: 'ENERGY', 
    phonetic: '/ˈenədʒi/', 
    translation: '能量', 
    usage: 'The strength and vitality required for sustained physical or mental activity.',
    usageTrans: '持续身体或精神活动所需的强度和活力。'
  },
  { 
    word: 'STAMINA', 
    phonetic: '/ˈstæmɪnə/', 
    translation: '耐力', 
    usage: 'The ability to sustain prolonged physical or mental effort.',
    usageTrans: '维持长时间身体或精神努力的能力。'
  },
  { 
    word: 'ENDURANCE', 
    phonetic: '/ɪnˈdjʊərəns/', 
    translation: '耐力', 
    usage: 'The fact or power of enduring an unpleasant or difficult process or situation without giving way.',
    usageTrans: '在不屈服的情况下忍受不愉快或困难过程或情况的事实或力量。'
  },
  { 
    word: 'RESILIENCE', 
    phonetic: '/rɪˈzɪliəns/', 
    translation: '韧性', 
    usage: 'The capacity to recover quickly from difficulties.',
    usageTrans: '从困难中快速恢复的能力。'
  },
  { 
    word: 'FORTITUDE', 
    phonetic: '/ˈfɔːtɪtjuːd/', 
    translation: '坚韧', 
    usage: 'Courage in pain or adversity.',
    usageTrans: '在痛苦或逆境中的勇气。'
  },
  { 
    word: 'COURAGE', 
    phonetic: '/ˈkʌrɪdʒ/', 
    translation: '勇气', 
    usage: 'The ability to do something that frightens one.',
    usageTrans: '做某件令人恐惧的事情的能力。'
  },
  { 
    word: 'BRAVERY', 
    phonetic: '/ˈbreɪvəri/', 
    translation: '勇敢', 
    usage: 'Behavior involving courage.',
    usageTrans: '涉及勇气的行为。'
  },
  { 
    word: 'VALOR', 
    phonetic: '/ˈvælə/', 
    translation: '英勇', 
    usage: 'Great courage in the face of danger, especially in battle.',
    usageTrans: '面对危险时的巨大勇气，特别是在战斗中。'
  },
  { 
    word: 'HEROISM', 
    phonetic: '/ˈherəʊɪzəm/', 
    translation: '英雄主义', 
    usage: 'Great bravery.',
    usageTrans: '巨大的勇敢。'
  },
  { 
    word: 'SACRIFICE', 
    phonetic: '/ˈsækrɪfaɪs/', 
    translation: '牺牲', 
    usage: 'An act of giving up something valued for the sake of something else regarded as more important or worthy.',
    usageTrans: '放弃被认为更重要或更有价值的东西的行为。'
  },
  { 
    word: 'CONTRIBUTION', 
    phonetic: '/ˌkɒntrɪˈbjuːʃən/', 
    translation: '贡献', 
    usage: 'A gift or payment to a common fund or collection.',
    usageTrans: '对共同基金或集合的礼物或付款。'
  },
  { 
    word: 'SERVICE', 
    phonetic: '/ˈsɜːvɪs/', 
    translation: '服务', 
    usage: 'The action of helping or doing work for someone.',
    usageTrans: '帮助或为某人做工作的行动。'
  },
  { 
    word: 'SUPPORT', 
    phonetic: '/səˈpɔːt/', 
    translation: '支持', 
    usage: 'Bear all or part of the weight of; hold up.',
    usageTrans: '承受全部或部分重量；支撑。'
  },
  { 
    word: 'ASSISTANCE', 
    phonetic: '/əˈsɪstəns/', 
    translation: '协助', 
    usage: 'The action of helping someone with a task.',
    usageTrans: '帮助某人完成任务的行动。'
  },
  { 
    word: 'AID', 
    phonetic: '/eɪd/', 
    translation: '援助', 
    usage: 'Help, typically of a practical nature.',
    usageTrans: '帮助，通常是实际性质的。'
  },
  { 
    word: 'HELP', 
    phonetic: '/help/', 
    translation: '帮助', 
    usage: 'Make it easier for (someone) to do something by offering one\'s services or resources.',
    usageTrans: '通过提供某人的服务或资源使（某人）更容易做某事。'
  }
];
