import type { GameEvent } from '../../types/game'

export const galacticCoreEvents: GameEvent[] = [
  // 1. 人马座A*超大质量黑洞远征 (critical, unique) — grants 'core_expedition' flag
  {
    id: 'gcore_001',
    stage: 'galactic_core',
    type: 'critical',
    title: '深入银心：人马座A*远征',
    description: '人马座A*——银河系中心那个质量相当于四百万颗太阳的超大质量黑洞——一直是人类文明最大的禁区和最强烈的好奇心所在。经过百年筹备，你的"深渊之眼"远征舰队终于集结完毕。旗舰"事件视界号"搭载着最先进的引力屏蔽技术和时空稳定器，将带领三千名志愿者向那个连光都无法逃脱的深渊进发。这是人类文明最危险也最伟大的探险。',
    choices: [
      {
        id: 'full_expedition',
        text: '亲率旗舰舰队，直接奔赴事件视界',
        effects: {
          specialFlag: 'core_expedition',
          attributeEffects: [{ attribute: 'ambition', change: 7 }, { attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'fleetSize', change: -5 }, { resource: 'spaceEnergy', change: -30 }, { resource: 'influence', change: 15 }],
          deathRisk: 0.05,
        },
        preview: '向宇宙最极端的存在发起挑战——这是文明的巅峰时刻',
      },
      {
        id: 'staged_approach',
        text: '建立层层推进的中继基地，稳步向银心逼近',
        effects: {
          specialFlag: 'core_expedition',
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'fleetSize', change: -3 }, { resource: 'spaceEnergy', change: -20 }, { resource: 'minerals', change: -15 }, { resource: 'influence', change: 10 }],
        },
        preview: '安全而周密的推进——每一步都为下一步提供保障',
      },
      {
        id: 'unmanned_probe',
        text: '先派无人探测舰队打前站',
        effects: {
          specialFlag: 'core_expedition',
          attributeEffects: [{ attribute: 'intelligence', change: 7 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'spaceEnergy', change: -15 }, { resource: 'influence', change: 5 }],
        },
        preview: '用机器承担最大的风险——信息比英雄主义更重要',
      },
    ],
    autoResolve: false,
    probability: 1.0,
    unique: true,
  },

  // 2. 黑洞能量利用技术
  {
    id: 'gcore_002',
    stage: 'galactic_core',
    type: 'positive',
    title: '黑洞能源：彭罗斯过程突破',
    description: '远征舰队传回了一项革命性的发现：在接近人马座A*的旋转外边界时，科学家们成功验证了彭罗斯过程的工程可行性。通过向黑洞的能层中投入物质并回收被加速的碎片，可以提取黑洞自身的旋转能量。理论计算表明，仅人马座A*一个黑洞的可提取能量就足以供整个银河文明使用数万亿年。',
    choices: [
      {
        id: 'build_harvester',
        text: '建造黑洞能量收割装置',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: 50 }, { resource: 'techPoints', change: 15 }, { resource: 'minerals', change: -25 }],
        },
        preview: '驾驭黑洞之力——这是卡尔达肖夫III型文明的标志',
      },
      {
        id: 'cautious_testing',
        text: '小规模测试，确保不会扰动黑洞稳定性',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: 25 }, { resource: 'techPoints', change: 10 }],
        },
        preview: '在宇宙最暴力的引擎面前，谨慎是唯一明智的态度',
      },
    ],
    autoResolve: false,
    probability: 0.25,
    unique: true,
    requireEvents: ['gcore_001'],
    conditions: [
      { type: 'flag', target: 'core_expedition', operator: '==', value: 'true' },
    ],
  },

  // 3. 远古文明遗迹发现
  {
    id: 'gcore_003',
    stage: 'galactic_core',
    type: 'critical',
    title: '创世者遗迹',
    description: '在银心附近一颗被引力潮汐撕裂的行星残骸中，你的考古舰队发现了不可思议的东西——一座完整的远古建筑群，由某种能够抵抗黑洞引力的未知材质建造。碳同位素测年显示：它有超过一百亿年的历史——比银河系本身还要古老。这不是银河系中诞生的文明留下的遗产。这个建筑的创造者，来自宇宙的黎明时代。',
    choices: [
      {
        id: 'enter_ruins',
        text: '亲自率领精英团队进入遗迹',
        effects: {
          specialFlag: 'ancient_ruins_entered',
          attributeEffects: [{ attribute: 'intelligence', change: 9 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 25 }, { resource: 'influence', change: 12 }],
          deathRisk: 0.03,
        },
        preview: '踏入创世者的神殿——也许你将触碰宇宙本身的秘密',
      },
      {
        id: 'robot_exploration',
        text: '用机器人先行探索，确保安全后再进入',
        effects: {
          specialFlag: 'ancient_ruins_entered',
          attributeEffects: [{ attribute: 'intelligence', change: 7 }],
          resourceEffects: [{ resource: 'techPoints', change: 18 }, { resource: 'influence', change: 8 }],
        },
        preview: '谨慎而系统的探索——不急于一时',
      },
      {
        id: 'seal_ruins',
        text: '封存遗迹，等待更成熟的技术再探索',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 5 }],
        },
        preview: '有些门，在你准备好之前，最好不要打开',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    requireEvents: ['gcore_001'],
  },

  // 4. 信息悖论研究
  {
    id: 'gcore_004',
    stage: 'galactic_core',
    type: 'neutral',
    title: '黑洞信息悖论：终极答案',
    description: '你在银心的研究团队取得了一项将震动所有已知文明物理学界的发现：通过对黑洞霍金辐射的精确测量，他们找到了证据表明信息确实不会在黑洞中被永久摧毁——而是以一种极其精妙的方式编码在辐射之中。这不仅解决了困扰物理学数千年的信息悖论，还暗示着一个更惊人的可能性：黑洞可能是通向其他宇宙的数据通道。',
    choices: [
      {
        id: 'decode_radiation',
        text: '尝试解码黑洞辐射中的信息',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 7 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'spaceEnergy', change: -15 }],
        },
        preview: '如果辐射中真的编码了信息——它们来自哪里？来自何时？',
      },
      {
        id: 'publish_findings',
        text: '向银河学术界公开发现，推动联合研究',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'influence', change: 10 }, { resource: 'alienAlliances', change: 1 }],
        },
        preview: '这一发现属于全银河——分享知识将加速理解宇宙的进程',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    requireEvents: ['gcore_001'],
  },

  // 5. 银心极端环境挑战 (repeatable, cooldown 4)
  {
    id: 'gcore_005',
    stage: 'galactic_core',
    type: 'negative',
    title: '银心极端环境危机',
    description: '银心区域的极端环境再次对你的舰队发起了挑战。密集的恒星、高能辐射、引力异常和物质喷流构成了一个充满死亡陷阱的迷宫。每一次在银心区域的行动都是在与宇宙最狂暴的力量赛跑。',
    descriptionVariants: [
      '一颗距离人马座A*仅数光时的恒星突然进入超新星前兆阶段，其膨胀的外壳正在吞噬你在附近建立的研究站。紧急撤离信号已经发出，但银心的引力迷宫让逃生路线变得极其复杂。',
      '银心喷流的方向发生了不可预测的偏移，一束等离子流直扑你的能量收集阵列。阵列的护盾正在极限运转，工程师们报告如果不在两个小时内调整轨道，整个阵列将被气化。',
    ],
    choices: [
      {
        id: 'emergency_response',
        text: '启动应急方案，全力救援',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -12 }, { resource: 'fleetSize', change: -1 }, { resource: 'techPoints', change: 3 }],
        },
        preview: '在银心深处，每一次危机都是一堂代价高昂的课',
      },
      {
        id: 'strategic_withdrawal',
        text: '暂时退出危险区域，等待环境改善',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -5 }, { resource: 'techPoints', change: -3 }],
        },
        preview: '留得青山在，银心不会消失，下次再来',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 4,
  },

  // 6. 神秘信号源追踪
  {
    id: 'gcore_006',
    stage: 'galactic_core',
    type: 'neutral',
    title: '银心深处的神秘信号',
    description: '你的量子通讯阵列捕捉到了一组来自人马座A*事件视界极近处的信号。信号的特征完全不同于任何已知的自然或人工源——它似乎在用某种基于时空曲率变化的方式传递信息。最令人震惊的是：信号中包含的数学结构与你的远征舰队的识别编码有微弱的相似性。仿佛有什么东西……在回应你。',
    choices: [
      {
        id: 'respond_signal',
        text: '尝试回复信号',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'luck', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '向深渊伸出手——也许深渊也在向你伸手',
      },
      {
        id: 'analyze_signal',
        text: '仅记录和分析，不做任何回应',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }],
        },
        preview: '在面对完全未知的存在时，沉默是最安全的选择',
      },
      {
        id: 'investigate_source',
        text: '派遣无人探测器尽可能接近信号源',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'fleetSize', change: -1 }, { resource: 'spaceEnergy', change: -8 }],
        },
        preview: '真相就在事件视界之畔——付出代价也要看清它',
      },
    ],
    autoResolve: false,
    probability: 0.18,
    unique: true,
    requireEvents: ['gcore_001'],
  },

  // 7. 黑洞时间扭曲
  {
    id: 'gcore_007',
    stage: 'galactic_core',
    type: 'neutral',
    title: '时间的深渊',
    description: '在接近人马座A*的过程中，你的舰队经历了剧烈的时间膨胀效应。根据舰载时钟，舰队在黑洞附近运行了三个月；但当与外界重新建立通讯时，他们被告知外部已经过去了十五年。你的一些决策在银心内部做出时还是新鲜的，等传回外界已经成了历史。而那些在外界等待的人，已经在漫长的等待中改变了太多。',
    choices: [
      {
        id: 'use_time_dilation',
        text: '利用时间膨胀建立"时间加速研究所"',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 7 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '在黑洞附近，一年可以完成外界十年的研究',
      },
      {
        id: 'compensate_time_loss',
        text: '建立时间同步协议，补偿时间差异造成的管理困难',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'techPoints', change: 5 }],
        },
        preview: '当时间本身变成了变量，治理也需要新的范式',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    requireEvents: ['gcore_001'],
  },

  // 8. 银心高能辐射防护 (repeatable, cooldown 4)
  {
    id: 'gcore_008',
    stage: 'galactic_core',
    type: 'negative',
    title: '辐射风暴来袭',
    description: '银心区域突发高能辐射暴，强度远超预测模型的上限。你的舰队和银心设施正在承受空前的辐射冲击，防护系统逐渐逼近极限。',
    descriptionVariants: [
      '一次大规模的银心磁星爆发释放出海量伽马射线，你的三座银心研究站的外壳辐射计量值已超过安全阈值的两百倍。紧急降落的时间窗口只剩四个小时。',
      '银心等离子体云突然变得异常活跃，密集的高能粒子如同子弹般轰击着你的舰船。防护层正以肉眼可见的速度消融，工程部门报告至少需要三天来更换所有损坏的屏蔽组件。',
    ],
    choices: [
      {
        id: 'reinforce_shields',
        text: '紧急加固辐射防护系统',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'minerals', change: -12 }, { resource: 'spaceEnergy', change: -8 }, { resource: 'techPoints', change: 3 }],
        },
        preview: '用资源换安全——在银心深处没有第二次机会',
      },
      {
        id: 'temporary_retreat',
        text: '暂时撤退到安全距离',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -5 }, { resource: 'techPoints', change: -2 }],
        },
        preview: '三十六计走为上——等辐射暴过去再继续',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 4,
  },

  // 9. 远古技术解密 (repeatable, cooldown 5)
  {
    id: 'gcore_009',
    stage: 'galactic_core',
    type: 'positive',
    title: '远古科技破解',
    description: '你的解码团队在分析创世者遗迹中回收的数据时，又成功解密了一段新的远古技术档案。每一次解密都像打开一个潘多拉之盒——里面的知识足以重塑整个技术范式。',
    descriptionVariants: [
      '最新解密的远古文件描述了一种利用时空褶皱进行瞬时通讯的方法，其带宽和速度都远超当前的量子纠缠通讯。工程师们已经开始根据这份"教程"尝试制造原型机。',
      '一段关于物质-能量直接转换的远古理论被成功翻译。如果理论正确，它将允许以近乎100%的效率将任何物质转化为纯能量——这意味着一小块陨石就能产生足以驱动整支舰队的动力。',
    ],
    choices: [
      {
        id: 'reverse_engineer',
        text: '全力逆向工程，尽快实用化',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'spaceEnergy', change: -8 }],
        },
        preview: '站在巨人的肩膀上——远古智慧将被重新点亮',
      },
      {
        id: 'thorough_analysis',
        text: '深入理解原理后再尝试应用',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }],
        },
        preview: '知其然也要知其所以然——不理解的技术可能是定时炸弹',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 5,
    conditions: [
      { type: 'flag', target: 'ancient_ruins_entered', operator: '==', value: 'true' },
    ],
  },

  // 10. 银心远征队士气 (repeatable, cooldown 3)
  {
    id: 'gcore_010',
    stage: 'galactic_core',
    type: 'negative',
    title: '远征队士气危机',
    description: '银心的恶劣环境和与外部世界的时间脱节正在严重侵蚀远征队员的心理健康。心理顾问报告出现了大面积的焦虑、抑郁和思乡情绪，部分队员开始质疑远征的意义。',
    descriptionVariants: [
      '一名资深科学家在值班时崩溃了——他刚刚计算出由于时间膨胀，他在太阳系出生的孙子可能已经比他还要老了。远征队中蔓延着一种深深的时间性丧失感。',
      '银心的极端引力环境导致人体生理节律严重紊乱，大量队员出现失眠、幻觉和认知下降。医疗团队警告如果不采取措施，队伍的有效战斗力将在三个月内下降40%。',
      '一封来自太阳系的家书经过漫长的时空旅途终于到达了银心基地。但由于时间膨胀，信中问候的人已经去世了十年。这封迟到的信在整个基地引发了一场无声的情感海啸。',
    ],
    choices: [
      {
        id: 'morale_programs',
        text: '启动心理支持计划，改善生活条件',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -5 }, { resource: 'population', change: 1 }],
        },
        preview: '人心是远征最珍贵的资源——必须悉心呵护',
      },
      {
        id: 'rotation_system',
        text: '建立轮岗制度，定期将队员送回文明区域休整',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -8 }, { resource: 'fleetSize', change: -1 }],
        },
        preview: '与亲人重聚的机会是最好的士气药方',
      },
      {
        id: 'appeal_to_mission',
        text: '强调使命的伟大意义，激发荣誉感',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: 3 }],
        },
        preview: '用信念对抗恐惧——但精神的极限终究存在',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    cooldown: 3,
  },

  // 11. 引力异常事件 (repeatable, cooldown 4)
  {
    id: 'gcore_011',
    stage: 'galactic_core',
    type: 'negative',
    title: '引力异常',
    description: '银心的引力环境发生了不可预测的剧烈波动，你的舰队和设施正在承受异常的潮汐力。导航系统的计算被完全打乱，几艘舰船已经偏离了预定轨道。',
    descriptionVariants: [
      '一个从未被观测到的中等质量黑洞突然出现在你的舰队航线上——或者说，是你的舰队飞进了它的引力势阱。紧急制动消耗了大量能量，但至少避免了被吞噬的命运。',
      '银心附近的两颗中子星开始了它们数十亿年一遇的致命之舞——它们正在相互旋转并逐渐靠近，引力波的强度让你的时空稳定器发出了红色警报。',
      '人马座A*的吸积盘发生了剧烈扰动，一股物质喷流改变了方向直扑你的银心基地。引力场的变化让整个基地的结构在嘎吱作响中变形。',
    ],
    choices: [
      {
        id: 'adapt_trajectory',
        text: '重新计算轨道，适应引力变化',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -10 }, { resource: 'techPoints', change: 5 }],
        },
        preview: '在引力的风暴中找到新的平衡——银心教会你的第一课',
      },
      {
        id: 'emergency_anchor',
        text: '启动引力锚定系统，原地固守',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -15 }, { resource: 'minerals', change: -5 }],
        },
        preview: '硬扛引力异常——代价高昂但能保住阵地',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 4,
  },

  // 12. 暗物质研究突破 (repeatable, cooldown 5)
  {
    id: 'gcore_012',
    stage: 'galactic_core',
    type: 'positive',
    title: '暗物质研究突破',
    description: '银心密集的暗物质分布为你的研究提供了无与伦比的实验条件。研究团队再次取得了重大进展，对暗物质的理解又深入了一个层次。',
    descriptionVariants: [
      '科学家们在银心附近的暗物质密集区成功构建了第一个暗物质"晶格"——一种完全由暗物质粒子交互作用维持的稳定结构。这为暗物质工程学开辟了全新的大门。',
      '通过对银心引力透镜效应的精密测量，团队绘制出了迄今最详细的暗物质三维分布图。图中显示了一个惊人的模式——暗物质并非随机分布，而是形成了一个覆盖整个银河系的网络结构，如同宇宙的骨架。',
    ],
    choices: [
      {
        id: 'dark_matter_tech',
        text: '推动暗物质工程化应用',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'spaceEnergy', change: 10 }],
        },
        preview: '驾驭暗物质——掌控宇宙27%的质能',
      },
      {
        id: 'fundamental_research',
        text: '深入基础研究，探究暗物质的终极本质',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 7 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '暗物质的秘密也许连接着更深层的宇宙真理',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 5,
  },

  // 13. 失踪远征队搜索 (repeatable, cooldown 5)
  {
    id: 'gcore_013',
    stage: 'galactic_core',
    type: 'negative',
    title: '失踪的远征队',
    description: '一支深入银心的探险分队失去了联系。他们最后发送的数据包中，只有一组加密坐标和一段被引力噪声严重干扰的语音片段："……不应该在这里……它一直在……"。搜救还是放弃，这是一个必须面对的选择。',
    descriptionVariants: [
      '派往人马座A*近距离观测的无人探测器群集体失联。但奇怪的是，它们并没有被摧毁的信号——好像突然之间从这个宇宙中消失了。工程师们检查了所有可能的故障原因，一无所获。',
      '一支由三艘重型科考船组成的银心深测队在进入一个引力异常区域后失踪。卫星追踪显示他们的航迹在某一个点突然终止——不是被摧毁，是消失。两周后，其中一艘船的残骸被发现在三百光年之外的地方，船上空无一人但维生系统仍在运行。',
    ],
    choices: [
      {
        id: 'search_and_rescue',
        text: '不惜代价搜救',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'fleetSize', change: -2 }, { resource: 'spaceEnergy', change: -12 }, { resource: 'population', change: -2 }],
        },
        preview: '不抛弃不放弃——即使在银心的深渊中',
      },
      {
        id: 'memorial_and_move_on',
        text: '宣布失踪，举行追悼仪式后继续任务',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'population', change: -3 }],
        },
        preview: '银心吞噬了太多勇敢的灵魂——但远征不能因此止步',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    repeatable: true,
    cooldown: 5,
  },

  // 14. 银心区域测绘进展 (repeatable, cooldown 3)
  {
    id: 'gcore_014',
    stage: 'galactic_core',
    type: 'positive',
    title: '银心测绘新进展',
    description: '你的测绘舰队完成了银心区域新一轮的空间测量工作，覆盖范围又向人马座A*推进了一步。越来越详细的银心地图正在成形，为未来的深入探索提供了宝贵的导航数据。',
    descriptionVariants: [
      '最新的引力波探测器阵列完成校准后，成功绘制出了人马座A*周围50光年范围内最详细的时空曲率图。图中显示了多条此前未知的安全航道，可以在最大限度降低风险的前提下接近黑洞。',
      '测绘团队利用银心脉冲星网络建立了一套精确的银心定位系统。现在，任何在银心区域活动的舰船都能精确知道自己的位置——误差不超过一千公里，这在银心那样的引力混沌中是不可思议的精度。',
      '一轮大规模的光谱分析工作揭示了银心区域恒星分布的全新细节：数千颗此前被辐射噪声掩盖的暗弱恒星被标定，其中部分可能拥有行星系统。银心也许并不像看起来那样不适合殖民。',
    ],
    choices: [
      {
        id: 'expand_mapping',
        text: '扩大测绘范围，争取绘制完整的银心地图',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'influence', change: 5 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '知识是征服银心的第一步——地图越完整，路越清晰',
      },
      {
        id: 'share_maps',
        text: '与银河各文明共享测绘数据',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'alienAlliances', change: 1 }, { resource: 'techPoints', change: 3 }],
        },
        preview: '开放的数据促成开放的合作——银心属于所有文明',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    cooldown: 3,
  },

  // 15. 银心殖民地建设
  {
    id: 'gcore_015',
    stage: 'galactic_core',
    type: 'positive',
    title: '银心第一个永久基地',
    description: '经过无数次失败和改良，你的工程师们终于在银心区域建立了第一个永久性居住基地。这座被称为"星渊要塞"的空间站建造在两颗中子星的引力平衡点上，利用它们的磁场作为天然的辐射护盾。基地的第一批常驻人员正在举行启用仪式。',
    choices: [
      {
        id: 'expand_fortress',
        text: '以星渊要塞为核心，建设银心殖民网络',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'colonies', change: 1 }, { resource: 'minerals', change: -20 }, { resource: 'spaceEnergy', change: -15 }, { resource: 'influence', change: 10 }],
        },
        preview: '在银河最危险的心脏地带扎下根——这是无畏者的勋章',
      },
      {
        id: 'research_hub',
        text: '将基地打造为纯粹的科研中心',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'minerals', change: -10 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '银心是宇宙级的实验室——让科学成为这里的唯一法则',
      },
    ],
    autoResolve: false,
    probability: 0.18,
    unique: true,
    requireEvents: ['gcore_001'],
    conditions: [
      { type: 'flag', target: 'core_expedition', operator: '==', value: 'true' },
    ],
  },

  // 16. 银心生命发现
  {
    id: 'gcore_016',
    stage: 'galactic_core',
    type: 'positive',
    title: '银心生命体',
    description: '你的生物探测器在银心的高能环境中检测到了不可能存在的东西——生命。这种以等离子态存在的生命形式直接以恒星辐射为食，在温度高达百万度的环境中如鱼得水。它们的"身体"是流动的带电粒子云，而它们的"思维"——如果可以这么称呼的话——是磁力线的编织图案。人类对"生命"的定义可能需要彻底改写。',
    choices: [
      {
        id: 'attempt_communication',
        text: '尝试用电磁脉冲与之交流',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 7 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'alienAlliances', change: 1 }, { resource: 'influence', change: 8 }],
        },
        preview: '这可能是文明史上最不可思议的第一次接触',
      },
      {
        id: 'study_from_distance',
        text: '远距离观察研究，不干预其存在',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'influence', change: 5 }],
        },
        preview: '宇宙的想象力远超人类——先理解再接触',
      },
    ],
    autoResolve: false,
    probability: 0.12,
    unique: true,
    conditions: [
      { type: 'flag', target: 'core_expedition', operator: '==', value: 'true' },
    ],
  },

  // 17. 银心引力透镜天文台
  {
    id: 'gcore_017',
    stage: 'galactic_core',
    type: 'positive',
    title: '宇宙之眼：银心天文台',
    description: '你的科学家们提出了一个绝妙的构想：利用人马座A*超大质量黑洞的引力透镜效应，建造一座终极天文台。通过精确计算黑洞弯曲的光线路径，可以观测到宇宙最遥远角落的细节——甚至能看到宇宙诞生初期的景象。',
    choices: [
      {
        id: 'build_observatory',
        text: '建造银心引力透镜天文台',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 7 }],
          resourceEffects: [{ resource: 'techPoints', change: 18 }, { resource: 'minerals', change: -15 }, { resource: 'spaceEnergy', change: -12 }, { resource: 'influence', change: 8 }],
        },
        preview: '用黑洞作为镜头，整个可观测宇宙尽收眼底',
      },
      {
        id: 'share_project',
        text: '邀请银河各文明共建共享',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'alienAlliances', change: 2 }, { resource: 'influence', change: 12 }, { resource: 'minerals', change: -8 }],
        },
        preview: '集全银河之力建造的天文台——文明合作的最高象征',
      },
    ],
    autoResolve: false,
    probability: 0.15,
    unique: true,
    requireEvents: ['gcore_001'],
  },

  // 18. 维度裂缝
  {
    id: 'gcore_018',
    stage: 'galactic_core',
    type: 'critical',
    title: '维度裂缝',
    description: '银心的极端引力环境撕开了一道裂缝——不是空间中的裂缝，而是维度本身的裂缝。通过这道裂缝，你的传感器检测到了完全不同的物理常数和能量形态。多元宇宙理论第一次有了直接的观测证据。裂缝正在缓慢扩大，科学家们对它是机会还是威胁争论不休。',
    choices: [
      {
        id: 'explore_rift',
        text: '向裂缝中发射探测器',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 9 }, { attribute: 'luck', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'fleetSize', change: -1 }, { resource: 'spaceEnergy', change: -10 }],
          deathRisk: 0.02,
        },
        preview: '窥探另一个宇宙——这是智慧生命最终极的好奇心',
      },
      {
        id: 'seal_rift',
        text: '尝试封闭裂缝，阻止未知风险',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -20 }, { resource: 'techPoints', change: 5 }],
        },
        preview: '未知的不仅仅是机遇——也可能是毁灭',
      },
    ],
    autoResolve: false,
    probability: 0.1,
    unique: true,
    conditions: [
      { type: 'flag', target: 'core_expedition', operator: '==', value: 'true' },
      { type: 'resource', target: 'techPoints', operator: '>=', value: 80 },
    ],
  },

  // 19. 创世者回声
  {
    id: 'gcore_019',
    stage: 'galactic_core',
    type: 'neutral',
    title: '创世者的回声',
    description: '在解析远古遗迹数据的过程中，你的AI系统突然自动激活了一段全息投影。投影中出现了一个由纯粹数学结构构成的"存在"——它自称是创世者留下的信息守护者。它用超越语言的数学概念向你传达了一条信息：银河系是被设计的，人马座A*是整个设计的"种子"。然后投影消散了，再也无法被唤醒。',
    choices: [
      {
        id: 'believe_message',
        text: '将这一信息作为指引，深入研究"设计论"',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'influence', change: 5 }],
        },
        preview: '如果银河真的是被设计的——那设计者想让你做什么？',
      },
      {
        id: 'skeptical_analysis',
        text: '视为远古AI的故障输出，仅保存技术数据',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }],
        },
        preview: '科学精神要求质疑一切——即使对象是百亿年前的存在',
      },
    ],
    autoResolve: false,
    probability: 0.12,
    unique: true,
    conditions: [
      { type: 'flag', target: 'ancient_ruins_entered', operator: '==', value: 'true' },
    ],
  },

  // 20. 银心矿业开发
  {
    id: 'gcore_020',
    stage: 'galactic_core',
    type: 'positive',
    title: '银心矿脉',
    description: '在银心区域的极端压力环境下，科学家发现了一种自然形成的超致密材料矿脉。这种材料的强度是已知最硬物质的千倍，却极其轻盈。用它建造的舰船将几乎坚不可摧。但开采条件极其恶劣——矿脉位于一颗即将被黑洞吞噬的恒星周围。',
    choices: [
      {
        id: 'high_risk_mining',
        text: '冒险开采，在恒星被吞噬前尽可能多地获取',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'minerals', change: 35 }, { resource: 'fleetSize', change: -2 }, { resource: 'spaceEnergy', change: -12 }],
          deathRisk: 0.02,
        },
        preview: '与黑洞争夺资源——这是宇宙级的极限采矿',
      },
      {
        id: 'sample_only',
        text: '仅采集样本用于研究，不进行大规模开采',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'minerals', change: 10 }, { resource: 'techPoints', change: 8 }],
        },
        preview: '研究这种材料的性质比获取大量原矿更有长远价值',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    conditions: [
      { type: 'flag', target: 'core_expedition', operator: '==', value: 'true' },
    ],
  },
]
