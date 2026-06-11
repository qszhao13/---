import type { GameEvent } from '../../types/game'

export const stellarColonizerEvents: GameEvent[] = [
  // 1. 半人马座阿尔法殖民计划
  {
    id: 'stellar_001',
    stage: 'stellar_colonizer',
    type: 'critical',
    title: '半人马座阿尔法殖民计划',
    description: '经过数十年的星际航行，你的先遣舰队终于抵达距太阳系最近的恒星系统——半人马座阿尔法。三颗恒星交织的光芒照亮了舰桥，传感器显示至少有两颗行星位于宜居带。这是人类第一次在另一颗恒星的光辉下呼吸，每一个人都屏住了气息。殖民计划的第一步，从此刻开始。',
    choices: [
      {
        id: 'full_colonization',
        text: '倾尽资源，全面殖民两颗宜居行星',
        effects: {
          specialFlag: 'alpha_centauri_colony',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'starSystems', change: 1 }, { resource: 'colonies', change: 2 }, { resource: 'population', change: 5 }, { resource: 'minerals', change: -30 }, { resource: 'spaceEnergy', change: -20 }],
        },
        preview: '人类的火种将在双星的光芒下延续',
      },
      {
        id: 'cautious_settlement',
        text: '先建立前哨基地，逐步推进殖民',
        effects: {
          specialFlag: 'alpha_centauri_colony',
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'starSystems', change: 1 }, { resource: 'colonies', change: 1 }, { resource: 'minerals', change: -15 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '稳扎稳打，确保每一步都建立在坚实的基础上',
      },
      {
        id: 'research_first',
        text: '优先开展科学考察，暂不大规模殖民',
        effects: {
          specialFlag: 'alpha_centauri_colony',
          attributeEffects: [{ attribute: 'intelligence', change: 7 }],
          resourceEffects: [{ resource: 'starSystems', change: 1 }, { resource: 'techPoints', change: 15 }, { resource: 'minerals', change: -10 }],
        },
        preview: '知识是比领土更持久的财富',
      },
    ],
    autoResolve: false,
    probability: 1.0,
    unique: true,
  },

  // 2. 巴纳德星系开发
  {
    id: 'stellar_002',
    stage: 'stellar_colonizer',
    type: 'positive',
    title: '巴纳德星系资源宝库',
    description: '探测船"远望号"从巴纳德星系发回令人振奋的报告：这颗暗红色矮星周围环绕着一条异常富饶的小行星带，蕴含的稀有矿物储量超过太阳系已知总量的三倍。更令人惊奇的是，星系中一颗冰巨星的卫星上检测到了液态水的痕迹。开发这片处女地，将极大地提升你的星际帝国的实力。',
    choices: [
      {
        id: 'mining_operation',
        text: '立即派遣采矿舰队，大规模开采稀有矿物',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'starSystems', change: 1 }, { resource: 'minerals', change: 40 }, { resource: 'fleetSize', change: -3 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '稀有矿脉将为帝国的扩张提供不竭动力',
      },
      {
        id: 'balanced_development',
        text: '矿业与殖民并举，在卫星上建立水资源殖民地',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'starSystems', change: 1 }, { resource: 'minerals', change: 25 }, { resource: 'colonies', change: 1 }, { resource: 'population', change: 3 }, { resource: 'spaceEnergy', change: -15 }],
        },
        preview: '一个既有经济价值又有战略纵深的完整星系',
      },
    ],
    autoResolve: false,
    probability: 0.25,
    unique: true,
    conditions: [
      { type: 'flag', target: 'alpha_centauri_colony', operator: '==', value: 'true' },
    ],
  },

  // 3. 异星环境适应
  {
    id: 'stellar_003',
    stage: 'stellar_colonizer',
    type: 'neutral',
    title: '异星环境适应危机',
    description: '殖民地传来紧急报告：1.3倍标准重力、高紫外线辐射和异星大气中的微量有毒成分正在严重影响殖民者的健康。第一批移民中已有12%出现骨骼肌肉问题，儿童的发育数据偏离地球标准。医疗团队提出了三种应对方案，每一种都意味着人类自身将被永久改变。',
    choices: [
      {
        id: 'genetic_adaptation',
        text: '启动基因改造计划，让人体适应异星环境',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'constitution', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'population', change: 3 }],
        },
        preview: '人类将不再只有一种形态——这是进化的新篇章',
      },
      {
        id: 'terraform_environment',
        text: '投入巨资进行环境改造，让星球适应人类',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'minerals', change: -25 }, { resource: 'spaceEnergy', change: -20 }, { resource: 'techPoints', change: 5 }, { resource: 'population', change: 5 }],
        },
        preview: '改造世界而非改造自身，代价高昂但保留了人类本质',
      },
      {
        id: 'dome_cities',
        text: '建造全封闭穹顶城市，在人工环境中生活',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'minerals', change: -15 }, { resource: 'population', change: 2 }],
        },
        preview: '安全但局促，穹顶之下的殖民者永远隔着一层玻璃看星空',
      },
    ],
    autoResolve: false,
    probability: 0.22,
    unique: true,
  },

  // 4. 殖民舰队损失 (repeatable, cooldown 5)
  {
    id: 'stellar_004',
    stage: 'stellar_colonizer',
    type: 'negative',
    title: '殖民舰队遭遇灾难',
    description: '一支殖民舰队在星际航行途中遭遇未知的引力异常区域，数艘舰船偏离航线后失联。搜救信号在亚空间中回荡，但深空的距离让一切救援都变成了与时间的赛跑。',
    descriptionVariants: [
      '前往新殖民星的运输舰队遭遇了密集的星际尘埃云，高速尘粒击穿了三艘护卫舰的护盾。舰队指挥官紧急报告：损失了15%的运载能力，部分低温休眠舱发生泄漏。',
      '星际航道上的一次微型伽马射线暴摧毁了舰队的通讯阵列和两艘补给舰。幸存舰船正在以最低功率维持航行，但到达目的地的时间将延迟数十年。',
    ],
    choices: [
      {
        id: 'rescue_mission',
        text: '派遣快速救援舰队前往搜救',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'fleetSize', change: -2 }, { resource: 'spaceEnergy', change: -10 }, { resource: 'population', change: -2 }],
        },
        preview: '不放弃任何一个人，但救援本身也充满风险',
      },
      {
        id: 'accept_losses',
        text: '记录损失，调整后续航线规划',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'fleetSize', change: -3 }, { resource: 'population', change: -5 }],
        },
        preview: '星际扩张从来不是没有代价的——用数据换取未来的安全',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 5,
  },

  // 5. 新星系发现与命名
  {
    id: 'stellar_005',
    stage: 'stellar_colonizer',
    type: 'positive',
    title: '未知星系的呼唤',
    description: '深空探测网络捕捉到一个令人兴奋的信号：在距离现有殖民边界约15光年处，一颗G型主序星被发现拥有完美的行星系统——至少四颗岩质行星，其中两颗位于宜居带。这是一片未被标记的星空，等待你赋予它名字和意义。',
    choices: [
      {
        id: 'name_after_earth',
        text: '以地球古文明命名，派遣殖民舰',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'starSystems', change: 1 }, { resource: 'fleetSize', change: -2 }, { resource: 'influence', change: 5 }],
        },
        preview: '新的星系将延续古老文明的记忆',
      },
      {
        id: 'strategic_reserve',
        text: '标记为战略储备星系，暂不开发',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }, { resource: 'influence', change: 3 }],
        },
        preview: '保留一片未被触碰的星域，也许未来会感谢今天的远见',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
  },

  // 6. 星际通讯网络
  {
    id: 'stellar_006',
    stage: 'stellar_colonizer',
    type: 'positive',
    title: '量子纠缠通讯网络',
    description: '你的科学团队实现了一项划时代的突破：利用量子纠缠效应构建的超光速通讯中继站原型机测试成功。信息第一次跨越了光年的鸿沟，以近乎实时的速度在恒星系之间传递。这意味着散布在星空中的殖民地不再是彼此孤立的岛屿。',
    choices: [
      {
        id: 'full_network',
        text: '建设覆盖所有殖民地的全域通讯网络',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'influence', change: 10 }, { resource: 'minerals', change: -20 }, { resource: 'spaceEnergy', change: -15 }],
        },
        preview: '星际文明的神经系统就此连通',
      },
      {
        id: 'military_priority',
        text: '优先为军事舰队部署通讯系统',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'militaryPower', change: 10 }, { resource: 'minerals', change: -10 }],
        },
        preview: '掌握信息优势就是掌握星际战场的主动权',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    conditions: [
      { type: 'resource', target: 'starSystems', operator: '>=', value: 3 },
    ],
  },

  // 7. 殖民者文化认同危机 (repeatable, cooldown 4)
  {
    id: 'stellar_007',
    stage: 'stellar_colonizer',
    type: 'negative',
    title: '殖民者的身份迷失',
    description: '来自半人马座殖民地的文化报告令人忧虑：新一代殖民者开始自称"星裔"而非"地球人"，他们对母星的历史和文化日渐陌生。殖民地的艺术、语言甚至价值观正在加速偏离人类文明主流。这是文化演化的自然过程，还是文明分裂的前兆？',
    descriptionVariants: [
      '巴纳德星系的殖民者发起了"新人类宣言"运动，声称在异星环境下进化了三代人的他们已不再是传统意义上的"地球人"。他们要求独立的文化承认和政治自治权，殖民地广场上飘扬着自行设计的旗帜。',
      '一场关于"谁是真正的人类"的激烈辩论在星际网络上炸开了锅。在低重力环境中出生的殖民者与地球移民之间的隔阂日益加深，两个群体在饮食、社交礼仪甚至审美标准上都已大相径庭。',
    ],
    choices: [
      {
        id: 'cultural_unity_program',
        text: '推行星际文化统一教育计划',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '保持文化凝聚力，但可能压制了合理的文化多样性',
      },
      {
        id: 'embrace_diversity',
        text: '接纳多元文化，在多样性中寻找统一',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: -3 }, { resource: 'techPoints', change: 3 }],
        },
        preview: '人类文明不应只有一种声音，星辰大海中每颗星都有自己的歌',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 4,
  },

  // 8. 星系资源评估 (repeatable, cooldown 3)
  {
    id: 'stellar_008',
    stage: 'stellar_colonizer',
    type: 'neutral',
    title: '恒星系资源普查',
    description: '自动化探测器完成了对新发现恒星系统的全面资源评估。报告显示该星系拥有丰富的重元素矿藏，但同时也发现了若干潜在的环境风险。开发决策需要在利益与安全之间做出权衡。',
    descriptionVariants: [
      '深空探矿船在一颗褐矮星周围发现了罕见的超重元素矿带，这些元素是制造曲率引擎不可或缺的材料。但矿带位于辐射极强的区域，开采将面对严苛的技术挑战。',
      '一颗看似普通的红矮星系统被发现拥有异常丰富的氦-3储藏。多颗气态巨行星的大气层中氦-3浓度是太阳系平均值的百倍以上，足以为舰队提供数个世纪的燃料供应。',
      '新勘探的双星系统中，行星际空间散布着大量来自古老超新星遗迹的奇异物质碎片。科学家们对这些物质的性质众说纷纭，但一致认为它们拥有巨大的研究和应用价值。',
    ],
    choices: [
      {
        id: 'immediate_extraction',
        text: '立即组织开采，抢占资源先机',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'minerals', change: 20 }, { resource: 'spaceEnergy', change: -8 }, { resource: 'fleetSize', change: -1 }],
        },
        preview: '先到先得，星际竞争不等人',
      },
      {
        id: 'careful_survey',
        text: '深入调研后再制定开发计划',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'minerals', change: 10 }],
        },
        preview: '磨刀不误砍柴工，充分的调研意味着更高效的开采',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    cooldown: 3,
  },

  // 9. 殖民地治理挑战 (repeatable, cooldown 4)
  {
    id: 'stellar_009',
    stage: 'stellar_colonizer',
    type: 'negative',
    title: '殖民地治理困局',
    description: '随着殖民地数量增加，治理难题接踵而至。远隔光年的距离使得中央指令往往滞后于本地需求，殖民地总督们开始抱怨决策效率低下，部分偏远殖民地甚至出现了"自治委员会"的苗头。',
    descriptionVariants: [
      '三个殖民地同时爆发了资源分配争端，各方指责中央偏袒另外两方。殖民地议会的联合质询会上，措辞越来越激烈，有代表甚至公开提出"星系自决权"的概念。',
      '一颗偏远殖民星球的总督擅自修改了移民配额和税收政策，引发连锁反应——其他殖民地纷纷效仿，中央权威正在被一点点蚕食。你收到的报告中，"前例"这个词出现了三十七次。',
    ],
    choices: [
      {
        id: 'centralize_control',
        text: '加强中央集权，派遣监察使驻守各殖民地',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'militaryPower', change: 3 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '铁腕治理，确保星际帝国的统一与效率',
      },
      {
        id: 'federal_system',
        text: '建立联邦制度，赋予殖民地有限自治权',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 3 }, { resource: 'population', change: 3 }],
        },
        preview: '在统一与自治之间寻找精妙的平衡点',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 4,
  },

  // 10. 第一代原住民诞生
  {
    id: 'stellar_010',
    stage: 'stellar_colonizer',
    type: 'positive',
    title: '星辰之子：第一代原住民',
    description: '一个历史性的时刻到来了——在半人马座阿尔法殖民地，第一批完全在异星出生、成长并接受教育的孩子正式成年。他们从未踏足过地球，对他们来说，头顶的双星才是家乡的太阳。当他们的成人礼在殖民地广场上举行时，全星际网络都在直播这一刻。他们是真正的"星际人类"。',
    choices: [
      {
        id: 'celebrate_milestone',
        text: '举办盛大庆典，宣布"星际人类纪元"开始',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'population', change: 5 }],
        },
        preview: '这一天将被载入星际史册——人类真正成为了星际物种',
      },
      {
        id: 'future_focus',
        text: '将这一代培养为未来的星际探索者',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'population', change: 3 }],
        },
        preview: '生于星空的孩子，天生就是最好的星际航行者',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    conditions: [
      { type: 'flag', target: 'alpha_centauri_colony', operator: '==', value: 'true' },
    ],
  },

  // 11. 星际贸易航路 (repeatable, cooldown 3)
  {
    id: 'stellar_011',
    stage: 'stellar_colonizer',
    type: 'positive',
    title: '星际贸易航路开通',
    description: '你的商务部门报告了一个好消息：经过漫长的航线勘测和安全验证，一条新的星际贸易航路已经开通。货运舰队正在两个星系之间穿梭，交换着各自最丰富和最稀缺的资源。',
    descriptionVariants: [
      '一条途经红矮星引力弹弓的快速贸易航线被发现，将两个殖民地之间的运输时间缩短了40%。商会代表们在签署新贸易协定时难掩兴奋之情，货物订单已经排到了十年之后。',
      '殖民地之间的资源互补正在产生惊人的经济效益——一个星系的稀有矿物换另一个星系的生物制品，贸易额在短短几年内增长了三倍。星际商人正在成为一个新兴的职业阶层。',
    ],
    choices: [
      {
        id: 'free_trade',
        text: '推行星际自由贸易政策',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'minerals', change: 15 }, { resource: 'spaceEnergy', change: 8 }, { resource: 'influence', change: 3 }],
        },
        preview: '贸易的繁荣将惠及所有殖民地',
      },
      {
        id: 'controlled_trade',
        text: '建立中央贸易管制体系，统一调配资源',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'minerals', change: 10 }, { resource: 'influence', change: 8 }, { resource: 'militaryPower', change: 3 }],
        },
        preview: '掌控贸易就是掌控星际经济的命脉',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 3,
  },

  // 12. 殖民地防御需求 (repeatable, cooldown 5)
  {
    id: 'stellar_012',
    stage: 'stellar_colonizer',
    type: 'negative',
    title: '殖民地防御警报',
    description: '深空监测网络检测到不明物体正在以亚光速接近你的殖民边界。分析表明它们可能是自然天体碎片，也可能是……别的什么。殖民地防御系统响起了自建成以来的第一次警报，所有人都在等待你的指令。',
    descriptionVariants: [
      '一颗游荡的流浪行星正在逼近你最外围的殖民星系，其引力扰动已经开始影响外层行星的轨道。如果不采取措施，最坏的情况下可能导致一颗殖民行星脱离宜居轨道。',
      '殖民地的自动防御系统拦截了一批高能粒子流——来源不明，但其规律性表明它绝非自然现象。防御指挥官请求增派护卫舰队，并将防御等级提升至橙色。',
    ],
    choices: [
      {
        id: 'military_buildup',
        text: '紧急扩充殖民地防御舰队',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'fleetSize', change: 3 }, { resource: 'militaryPower', change: 8 }, { resource: 'minerals', change: -15 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '强大的军力是殖民地最好的护盾',
      },
      {
        id: 'defensive_network',
        text: '升级自动化防御网络与预警系统',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'militaryPower', change: 5 }, { resource: 'techPoints', change: 5 }, { resource: 'minerals', change: -10 }],
        },
        preview: '用科技构建星际防御的天网',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 5,
  },

  // 13. 新星科学发现 (repeatable, cooldown 4)
  {
    id: 'stellar_013',
    stage: 'stellar_colonizer',
    type: 'positive',
    title: '恒星系的科学奇迹',
    description: '殖民地的科学站传回了一项震撼学界的发现：在一颗年轻恒星的原行星盘中，观测到了全新形态的物质结构。这种结构在地球上的任何实验室中都从未被复现过，它可能是理解暗物质本质的关键线索。',
    descriptionVariants: [
      '一颗殖民行星的地壳深处发现了令人难以置信的结晶体网络，它们以某种未知的量子效应自发排列成复杂的信息存储结构。有些科学家兴奋地声称这可能是远古文明留下的"数据化石"。',
      '在一颗中子星附近的极端环境中，你的研究团队观测到了物质在极端压力下表现出的超流体特性。这一发现可能彻底改写凝聚态物理学，并为新型推进系统提供理论基础。',
    ],
    choices: [
      {
        id: 'massive_research',
        text: '投入大量资源进行深入研究',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'spaceEnergy', change: -10 }, { resource: 'minerals', change: -5 }],
        },
        preview: '科学的每一次突破都可能改变文明的走向',
      },
      {
        id: 'practical_application',
        text: '优先寻找实际应用价值',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'minerals', change: 10 }],
        },
        preview: '将理论转化为实际生产力是更紧迫的任务',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 4,
  },

  // 14. 先驱者的孤独 (repeatable, cooldown 4)
  {
    id: 'stellar_014',
    stage: 'stellar_colonizer',
    type: 'negative',
    title: '先驱者的孤独',
    description: '深夜，你站在旗舰的观测舱前，凝视着无尽的星空。光年之外的地球已经小到肉眼不可见。你已经活了数百年，见证了人类从一个行星文明成长为恒星际文明，但那些与你一同启程的老友——大多已经选择了终止延寿或在漫长的岁月中渐行渐远。权力、疆域、科技，一切都在增长，唯独身边能真正理解你的人越来越少。',
    descriptionVariants: [
      '又一位与你同时代的老朋友在遥远的殖民地辞世了。他在留给你的最后信息中说："你还在追逐星辰，我已经累了。这数百年的旅途，我最怀念的还是出发前夜我们在地球上看的那次日落。"你沉默了很久。',
      '一个普通的"日子"——如果在不同恒星系间跳转的你还能感知日子的话——你突然意识到自己已经整整十年没有和任何人进行过一次完全私人的、不涉及政务的对话了。星际帝国的缔造者，竟是宇宙中最孤独的人。',
    ],
    choices: [
      {
        id: 'find_companionship',
        text: '主动寻找志同道合的同行者',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: -3 }],
        },
        preview: '即使在星辰大海中，人终究需要温暖',
      },
      {
        id: 'embrace_solitude',
        text: '接受孤独，将全部精力投入事业',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }, { resource: 'influence', change: 3 }],
        },
        preview: '孤独是伟大者的宿命——用更大的成就来填满空虚',
      },
      {
        id: 'record_memoirs',
        text: '记录回忆，为后人留下先驱者的心路历程',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'charisma', change: 1 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 5 }],
        },
        preview: '文字能穿越时间和空间，让未来的星际旅人知道他们并不孤独',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    repeatable: true,
    cooldown: 4,
  },

  // 15. 恒星际引擎突破
  {
    id: 'stellar_015',
    stage: 'stellar_colonizer',
    type: 'positive',
    title: '曲率引擎重大突破',
    description: '你的顶级物理实验室传来令人激动的消息：经过无数次失败，科学家们终于在实验室尺度上实现了稳定的阿库别瑞气泡。虽然距离实用化还有巨大差距，但这意味着理论上的超光速旅行不再只是纸面上的公式。整个星际文明为之沸腾。',
    choices: [
      {
        id: 'massive_investment',
        text: '举全文明之力推进实用化研究',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 7 }, { attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'minerals', change: -30 }, { resource: 'spaceEnergy', change: -25 }],
        },
        preview: '如果成功，人类将彻底打破光速的枷锁',
      },
      {
        id: 'gradual_development',
        text: '稳步推进，不影响现有殖民计划',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'minerals', change: -10 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '革命性技术不能操之过急，两条腿走路更稳当',
      },
    ],
    autoResolve: false,
    probability: 0.15,
    unique: true,
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 50 },
    ],
  },

  // 16. 星际移民潮
  {
    id: 'stellar_016',
    stage: 'stellar_colonizer',
    type: 'positive',
    title: '星际移民浪潮',
    description: '随着殖民地建设的成功，一股前所未有的星际移民热潮席卷了太阳系。数以百万计的人类自愿报名前往新星系，殖民申请通道在开放后三分钟内就被挤爆。你的殖民地正以惊人的速度从前哨站成长为繁荣的星际都市。',
    choices: [
      {
        id: 'welcome_all',
        text: '开放移民，来者不拒',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'population', change: 10 }, { resource: 'colonies', change: 1 }, { resource: 'minerals', change: -10 }, { resource: 'spaceEnergy', change: -8 }],
        },
        preview: '人口就是力量，庞大的移民将为殖民地注入无穷活力',
      },
      {
        id: 'selective_immigration',
        text: '精英筛选制，优先接纳高技能人才',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'population', change: 5 }, { resource: 'techPoints', change: 8 }],
        },
        preview: '质量优于数量，精英移民将加速殖民地的科技进步',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
  },

  // 17. 星际考古发现
  {
    id: 'stellar_017',
    stage: 'stellar_colonizer',
    type: 'positive',
    title: '异星遗迹',
    description: '在一颗荒芜行星的地下洞穴系统中，探测机器人发现了排列整齐的非自然结构——光滑的几何图案刻在亿万年前形成的岩壁上。这不是地质作用，也不是任何已知的晶体生长模式。你面对的，可能是宇宙中第一个已消逝的外星文明留下的痕迹。',
    choices: [
      {
        id: 'full_excavation',
        text: '封锁区域，组建考古团队全面发掘',
        effects: {
          specialFlag: 'alien_ruins_discovered',
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'influence', change: 8 }, { resource: 'minerals', change: -8 }],
        },
        preview: '这可能是理解宇宙文明格局的第一把钥匙',
      },
      {
        id: 'secret_research',
        text: '秘密研究，不公开消息以避免恐慌',
        effects: {
          specialFlag: 'alien_ruins_discovered',
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }],
        },
        preview: '在不引起公众恐慌的情况下最大化研究收益',
      },
    ],
    autoResolve: false,
    probability: 0.12,
    unique: true,
  },

  // 18. 恒星耀斑危机
  {
    id: 'stellar_018',
    stage: 'stellar_colonizer',
    type: 'negative',
    title: '恒星超级耀斑',
    description: '殖民地所在恒星突然爆发了一次异常剧烈的超级耀斑，辐射量级是太阳最强耀斑的五十倍。行星磁场勉强挡住了最致命的粒子流，但通讯系统全面瘫痪，暴露在外的太阳能设施被摧毁殆尽。殖民地进入紧急状态。',
    choices: [
      {
        id: 'emergency_shield',
        text: '紧急启动全行星防护罩',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -20 }, { resource: 'minerals', change: -10 }, { resource: 'population', change: -2 }],
        },
        preview: '巨大的能量消耗换来了殖民地的安全',
      },
      {
        id: 'underground_evacuation',
        text: '全员撤入地下掩体',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'population', change: -5 }, { resource: 'spaceEnergy', change: -8 }],
        },
        preview: '地下的日子暗无天日，但至少活了下来',
      },
    ],
    autoResolve: false,
    probability: 0.15,
    unique: true,
  },

  // 19. 世代飞船归来
  {
    id: 'stellar_019',
    stage: 'stellar_colonizer',
    type: 'neutral',
    title: '世代飞船的回声',
    description: '一艘早期发射的世代飞船在失联两百年后突然恢复了通讯。飞船上的人类已经繁衍了七代，他们的文化、语言甚至生理特征都与当代人类有了显著差异。他们不知道自己的母文明已经拥有了超越他们技术千倍的能力，正带着对外部宇宙的天真好奇缓缓驶来。',
    choices: [
      {
        id: 'welcome_home',
        text: '迎接他们回归文明大家庭',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'population', change: 3 }, { resource: 'influence', change: 5 }],
        },
        preview: '无论走了多远，他们依然是人类大家庭的一份子',
      },
      {
        id: 'observe_study',
        text: '作为人类学研究对象进行观察',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }],
        },
        preview: '两百年的隔离进化是一个无法复制的研究样本',
      },
    ],
    autoResolve: false,
    probability: 0.1,
    unique: true,
  },

  // 20. 星际音乐节
  {
    id: 'stellar_020',
    stage: 'stellar_colonizer',
    type: 'positive',
    title: '星际音乐节',
    description: '为了促进各殖民地之间的文化交流，一场史无前例的星际音乐节在你的旗舰空间站上盛大举办。来自不同恒星系统的艺术家们带来了融合异星风景与人类情感的全新音乐形式——有人用巨行星的电磁场谱写交响曲，有人将中子星脉冲转化为节奏。整个星际文明为之共鸣。',
    choices: [
      {
        id: 'annual_tradition',
        text: '将音乐节定为年度传统，轮流在各星系举办',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '艺术是连接星辰大海中孤岛的无形桥梁',
      },
      {
        id: 'propaganda_use',
        text: '利用音乐节宣扬统一价值观',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 12 }],
        },
        preview: '文化软实力是最温柔也最深远的统治工具',
      },
    ],
    autoResolve: false,
    probability: 0.18,
    unique: true,
  },
]
