import type { GameEvent } from '../../types/game'

export const dysonBuilderEvents: GameEvent[] = [
  // 1. 戴森球工程启动（入场事件）
  {
    id: 'dyson_builder_001',
    stage: 'dyson_builder',
    type: 'critical',
    title: '戴森球：文明的终极工程',
    description: '你站在水星轨道的指挥平台上，太阳的光芒如此炽烈，即使隔着数层遮光屏幕也令人目眩。在你面前的全息投影上，三种戴森球方案旋转着：第一种是"戴森云"——数万亿面独立的太阳能板组成的庞大集群，像萤火虫围绕篝火；第二种是"戴森环"——一条环绕太阳的完整环形结构，壮观而高效；第三种是完整的"戴森球体"——将太阳完全包裹的巨型结构。每一种都将消耗整个水星质量的材料。你即将做出人类文明史上最重大的工程决定。',
    choices: [
      {
        id: 'dyson_swarm',
        text: '建造戴森云——灵活、可扩展，风险最低',
        effects: {
          specialFlag: 'start_dyson_sphere',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'spaceEnergy', change: 20 }, { resource: 'assets', change: -500 }, { resource: 'minerals', change: -30 }],
        },
        preview: '数万亿面光帆在太阳周围起舞，像一圈永不熄灭的萤火',
      },
      {
        id: 'dyson_ring',
        text: '建造戴森环——平衡效率与可行性的折中方案',
        effects: {
          specialFlag: 'start_dyson_sphere',
          attributeEffects: [{ attribute: 'ambition', change: 7 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'spaceEnergy', change: 30 }, { resource: 'assets', change: -700 }, { resource: 'minerals', change: -40 }],
        },
        preview: '一条光辉的巨环横亘在太阳赤道上，从此太阳不再独自旋转',
      },
      {
        id: 'dyson_sphere_full',
        text: '建造完整戴森球体——人类工程的极限挑战',
        effects: {
          specialFlag: 'start_dyson_sphere',
          attributeEffects: [{ attribute: 'ambition', change: 9 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'spaceEnergy', change: 50 }, { resource: 'assets', change: -1000 }, { resource: 'minerals', change: -60 }],
        },
        preview: '将一颗恒星完全包裹——这是神话还是工程？你将给出答案',
      },
    ],
    autoResolve: false,
    probability: 1.0,
    unique: true,
  },

  // 2. 水星拆解计划
  {
    id: 'dyson_builder_002',
    stage: 'dyson_builder',
    type: 'critical',
    title: '水星拆解方案',
    description: '戴森球所需的材料量超出了任何小行星带矿藏的供应能力。你的工程总监提出了一个令人震惊但逻辑无懈可击的方案：拆解水星。这颗距离太阳最近的行星拥有巨大的铁核和丰富的硅酸盐外壳，正是建造戴森球结构的理想原料。但拆解一颗行星——即使是一颗荒凉的行星——在道德和哲学上引发了激烈的争论。',
    choices: [
      {
        id: 'full_dismantling',
        text: '批准完全拆解水星，工程效率优先',
        effects: {
          specialFlag: 'mercury_dismantled',
          attributeEffects: [{ attribute: 'ambition', change: 7 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'minerals', change: 60 }, { resource: 'assets', change: -300 }, { resource: 'influence', change: -10 }],
        },
        preview: '太阳系将少一颗行星，但文明将多一个不朽的杰作',
      },
      {
        id: 'partial_mining',
        text: '只开采水星的外壳层，保留行星核心',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'minerals', change: 30 }, { resource: 'assets', change: -200 }],
        },
        preview: '取其所需而不竭泽而渔——虽然"泽"是一颗行星',
      },
      {
        id: 'asteroid_alternative',
        text: '放弃拆解水星，全力开发小行星带资源',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'minerals', change: 15 }, { resource: 'assets', change: -150 }, { resource: 'influence', change: 5 }],
        },
        preview: '保护每一颗行星的完整性——但工期将大幅延长',
      },
    ],
    autoResolve: false,
    probability: 0.85,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 3. 能源分配政治
  {
    id: 'dyson_builder_003',
    stage: 'dyson_builder',
    type: 'neutral',
    title: '戴森球能源分配权',
    description: '戴森球的第一批能源采集模块已经上线，源源不断的恒星能量通过微波和激光束传输到太阳系各处。但问题来了：谁有权分配这些能量？地球声称应当优先保障母星需求，火星坚持殖民地与地球平等，小行星带和外太阳系殖民地则要求按需分配。更复杂的是，几个殖民地威胁说如果不能获得足够的能源，他们将扣押戴森球的建设物资。',
    choices: [
      {
        id: 'centralized_distribution',
        text: '建立中央能源管理局，由你统一分配',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'charisma', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'spaceEnergy', change: 10 }],
        },
        preview: '掌握能源分配权就是掌握太阳系的命脉',
      },
      {
        id: 'market_pricing',
        text: '引入能源市场机制，按价格信号自动分配',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'assets', change: 100 }, { resource: 'spaceEnergy', change: 5 }],
        },
        preview: '市场是最高效的分配方式——如果你能容忍贫富差距',
      },
      {
        id: 'equal_allocation',
        text: '按殖民地人口平均分配，体现公平原则',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '公平可能意味着低效，但能换来太阳系的团结',
      },
    ],
    autoResolve: false,
    probability: 0.75,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 4. 文明等级跃迁仪式
  {
    id: 'dyson_builder_004',
    stage: 'dyson_builder',
    type: 'positive',
    title: '卡尔达肖夫指数跃迁',
    description: '当戴森球的能源采集量超过地球接收太阳能总量的十万倍时，你的首席科学家郑重宣布：人类文明正式从I型文明跃迁为II型文明。按照卡尔达肖夫指数，你们现在可以利用整颗恒星的全部能量输出。这个消息在太阳系中引发了前所未有的欢腾。你被邀请主持一场跨越太阳系的庆祝仪式。',
    choices: [
      {
        id: 'grand_ceremony',
        text: '举办盛大的文明跃迁仪式，让每个殖民地同步庆祝',
        effects: {
          specialFlag: 'civilization_type_2',
          attributeEffects: [{ attribute: 'charisma', change: 9 }, { attribute: 'mentality', change: 6 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 20 }, { resource: 'assets', change: -100 }],
        },
        preview: '从今天起，人类文明不再只是一颗行星上的涟漪',
      },
      {
        id: 'humble_reflection',
        text: '低调纪念，提醒人们宇宙之大与人类之渺小',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 7 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }],
        },
        preview: '哪怕利用了一颗恒星，在银河面前我们依然是沧海一粟',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 5. 建设里程碑——1%完成
  {
    id: 'dyson_builder_005',
    stage: 'dyson_builder',
    type: 'positive',
    title: '戴森球建设里程碑：1%',
    description: '戴森球工程达到了一个象征性的里程碑——1%完成。这听起来微不足道，但它代表着超过一百万块太阳能采集板已经就位，覆盖面积相当于地球总面积的两倍。从水星轨道望去，太阳周围已经能看到一层若有若无的光点矩阵，像一层最细微的面纱。',
    choices: [
      {
        id: 'accelerate_construction',
        text: '加速建设，目标下一个里程碑：10%',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: 15 }, { resource: 'assets', change: -200 }, { resource: 'minerals', change: -15 }],
        },
        preview: '工程的每一个百分点都在改写文明的能量等级',
      },
      {
        id: 'optimize_design',
        text: '暂停扩建，优化已有模块的效率',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'spaceEnergy', change: 8 }],
        },
        preview: '质量比速度更重要——这是千年工程，不必急于一时',
      },
    ],
    autoResolve: false,
    probability: 0.65,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 6. 建设里程碑——10%完成
  {
    id: 'dyson_builder_006',
    stage: 'dyson_builder',
    type: 'positive',
    title: '戴森球建设里程碑：10%',
    description: '戴森球工程突破10%完成度。太阳的面貌从太阳系任何角度看去都已经发生了可见的变化——一层淡淡的人造光环环绕着恒星。从地球仰望夜空，太阳落山后的余晖比以前更加璀璨，因为戴森球模块在反射着它们采集剩余的光线。地球上的天文爱好者们给这种新光芒起了个浪漫的名字："建造者之辉"。',
    choices: [
      {
        id: 'expand_workforce',
        text: '扩大建设规模，增加十万名太空工程师',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'population', change: 5 }, { resource: 'spaceEnergy', change: 20 }, { resource: 'assets', change: -300 }],
        },
        preview: '人类文明史上最大的工程项目需要最大规模的劳动力',
      },
      {
        id: 'automate_further',
        text: '用AI和自复制机器人替代大部分人工',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'spaceEnergy', change: 15 }, { resource: 'assets', change: -200 }],
        },
        preview: '让机器建造机器——效率和安全性的最优解',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 7. 反戴森环保运动
  {
    id: 'dyson_builder_007',
    stage: 'dyson_builder',
    type: 'negative',
    title: '反戴森球运动',
    description: '"让太阳自由！"——一个名为"恒星守护者"的运动席卷了太阳系。他们认为戴森球是对自然的亵渎，人类无权笼罩一颗恒星。运动者中不乏知名科学家和哲学家。他们在数个殖民地组织了大规模抗议，甚至有一小撮激进分子试图破坏戴森球的建设模块。更令人忧虑的是，这场运动在地球上获得了广泛的同情。',
    choices: [
      {
        id: 'public_debate',
        text: '与反对派进行公开辩论，用事实说服公众',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'assets', change: -30 }],
        },
        preview: '真理越辩越明——你有充分的理由相信文明进步的必要性',
      },
      {
        id: 'compromise_design',
        text: '修改设计，保留部分"太阳可见窗口"满足美学需求',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '工程效率略有损失，但赢得了更广泛的支持',
      },
      {
        id: 'ignore_opposition',
        text: '无视反对声音，工程进度不容任何耽搁',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'charisma', change: -8 }],
          resourceEffects: [{ resource: 'influence', change: -10 }, { resource: 'militaryPower', change: 3 }],
        },
        preview: '历史会证明你是正确的——或者让你承担代价',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 8. 戴森球对地球气候的影响
  {
    id: 'dyson_builder_008',
    stage: 'dyson_builder',
    type: 'negative',
    title: '地球气候异变',
    description: '地球的气象学家发出紧急警告：戴森球工程正在改变到达地球的太阳光谱和总辐照量。虽然变化仍在微小范围内，但已经导致了部分地区的农业产量下降和海洋温度异常。如果戴森球继续扩建，地球的气候系统可能面临不可逆转的改变。这是你始料未及的副作用。',
    choices: [
      {
        id: 'compensate_earth',
        text: '部署轨道反射镜为地球补光，维持原有辐照量',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'assets', change: -150 }, { resource: 'techPoints', change: 8 }],
        },
        preview: '用工程解决工程带来的问题——人类的老传统',
      },
      {
        id: 'adjust_dyson',
        text: '调整戴森球布局，确保地球方向光照不受影响',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -8 }, { resource: 'assets', change: -80 }],
        },
        preview: '地球是人类的故乡，值得特殊照顾',
      },
      {
        id: 'earth_adaptation',
        text: '推动地球居民适应新的光照条件',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'charisma', change: -5 }],
          resourceEffects: [{ resource: 'influence', change: -8 }],
        },
        preview: '文明在进步，旧世界必须学会适应新秩序',
      },
    ],
    autoResolve: false,
    probability: 0.55,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 9. 外星信号干扰
  {
    id: 'dyson_builder_009',
    stage: 'dyson_builder',
    type: 'neutral',
    title: '来自深空的信号',
    description: '戴森球的能量采集网络捕获了一组异常的电磁信号。这不是太阳活动，不是已知的天文现象，也不是设备故障。信号呈现出高度规律的数学结构——质数序列、几何常数、以及一段反复循环的二进制编码。你的通讯专家面色凝重："这不是自然现象。有什么东西在朝我们说话。"',
    choices: [
      {
        id: 'respond_signal',
        text: '用戴森球的能量发射回应信号',
        effects: {
          specialFlag: 'alien_signal_response',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -10 }, { resource: 'techPoints', change: 10 }],
          deathRisk: 0.01,
        },
        preview: '如果真有外星文明在那里，你刚刚按下了人类命运最大的赌注',
      },
      {
        id: 'listen_only',
        text: '只监听，不回应，继续解码分析',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }],
        },
        preview: '沉默或许是面对未知时最明智的策略',
      },
      {
        id: 'classify_signal',
        text: '将信号列为绝密，仅限核心团队知晓',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: -3 }],
        },
        preview: '公众还没准备好面对这个事实',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 10. 自复制探测器突破
  {
    id: 'dyson_builder_010',
    stage: 'dyson_builder',
    type: 'positive',
    title: '冯诺依曼探测器',
    description: '你的AI研究团队取得了一项足以改变文明轨迹的突破：他们成功开发出了第一代自复制太空探测器——冯诺依曼探测器。这种探测器可以在任何小行星上着陆，利用当地材料自我复制，然后飞向下一个目标。理论上，一台探测器可以在几百年内扩散到整个银河系。',
    choices: [
      {
        id: 'launch_probes',
        text: '立即向太阳系外发射第一批冯诺依曼探测器',
        effects: {
          specialFlag: 'von_neumann_probes',
          attributeEffects: [{ attribute: 'ambition', change: 7 }, { attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'assets', change: -200 }],
        },
        preview: '人类的触角即将延伸到恒星之间',
      },
      {
        id: 'safety_testing',
        text: '在太阳系内充分测试，确保自复制不会失控',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'assets', change: -100 }],
        },
        preview: '自复制的机器如果失控，将成为银河系的灾难',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 11. 戴森球哲学辩论
  {
    id: 'dyson_builder_011',
    stage: 'dyson_builder',
    type: 'neutral',
    title: '文明的意义之辩',
    description: '戴森球工程的推进让一个深层哲学问题浮出水面：人类建造戴森球究竟是为了什么？太阳系联邦哲学院组织了一场跨文明的大辩论。一派认为，能量就是力量，戴森球是抵御宇宙威胁的必须；另一派认为，无限的能量将导致无限的欲望，文明将在自身的贪婪中毁灭；还有一派主张，戴森球的意义在于让人类有能力探索终极问题——我们为什么存在。',
    choices: [
      {
        id: 'power_perspective',
        text: '支持"力量"论——生存是第一法则',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'militaryPower', change: 5 }, { resource: 'influence', change: 5 }],
        },
        preview: '黑暗森林中，只有强者才有资格思考哲学',
      },
      {
        id: 'exploration_perspective',
        text: '支持"探索"论——知识是文明的终极目标',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'influence', change: 5 }],
        },
        preview: '我们建造戴森球，是为了有朝一日读懂宇宙的密码',
      },
      {
        id: 'balance_perspective',
        text: '倡导"平衡"论——力量、智慧与谦逊缺一不可',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 8 }],
        },
        preview: '最深刻的智慧在于承认没有唯一的答案',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 12. 戴森球自动化管理系统
  {
    id: 'dyson_builder_012',
    stage: 'dyson_builder',
    type: 'neutral',
    title: '戴森球AI管理系统',
    description: '戴森球的规模已经超出了人类直接管理的能力——数十亿个独立模块需要实时协调。你的AI团队提出开发一个超级人工智能来管理整个戴森球系统。但这个AI的计算能力和自主决策权限将超越人类历史上任何一台计算机。有人担心，一旦这个AI失控，它就能利用戴森球的能量做任何事。',
    choices: [
      {
        id: 'full_ai_control',
        text: '给予AI完全自主管理权限',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'spaceEnergy', change: 10 }],
          deathRisk: 0.01,
        },
        preview: '效率最大化，但你将不再是这个工程的唯一主人',
      },
      {
        id: 'hybrid_management',
        text: '人机协同管理，关键决策保留人类审批',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'spaceEnergy', change: 5 }],
        },
        preview: '人类的判断力和AI的计算力——最佳搭档',
      },
    ],
    autoResolve: false,
    probability: 0.55,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 13. 戴森球内居住计划
  {
    id: 'dyson_builder_013',
    stage: 'dyson_builder',
    type: 'positive',
    title: '戴森球内部栖息地',
    description: '一位大胆的建筑师提出了一个惊人的构想：在戴森球结构的内侧表面建造居住区。利用旋转产生人工重力，利用太阳光进行照明和能量供给，一块戴森球面板就能承载数百万人的栖息地。如果实现，戴森球将不仅是能源设施，更是人类新的家园——一个环绕太阳的巨型世界。',
    choices: [
      {
        id: 'build_habitats',
        text: '批准在戴森球内侧建设首批居住区',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'population', change: 10 }, { resource: 'assets', change: -300 }, { resource: 'colonies', change: 2 }],
        },
        preview: '人类将生活在太阳的怀抱中，每一天都沐浴在恒星的光辉里',
      },
      {
        id: 'engineering_focus',
        text: '拒绝，戴森球是能源设施，不应分散工程资源',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: 8 }, { resource: 'minerals', change: 5 }],
        },
        preview: '专注于核心功能，不被浪漫幻想分心',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 14. 恒星工程学院
  {
    id: 'dyson_builder_014',
    stage: 'dyson_builder',
    type: 'positive',
    title: '恒星工程学院成立',
    description: '戴森球工程催生了一个全新的学科——恒星工程学。你决定成立太阳系第一所恒星工程学院，培养能够操纵恒星级能量的工程师和科学家。学院的招生广告在太阳系各殖民地引发了轰动，报名人数远超预期。这不仅是教育机构，更是人类面向星际未来的人才孵化器。',
    choices: [
      {
        id: 'elite_academy',
        text: '建立精英学院，严格筛选最优秀的头脑',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'assets', change: -100 }],
        },
        preview: '这里走出的每一个毕业生都将有能力改变一颗恒星的命运',
      },
      {
        id: 'open_education',
        text: '面向全太阳系开放在线课程，知识不应有门槛',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'influence', change: 10 }, { resource: 'population', change: 3 }],
        },
        preview: '让每一个心怀星辰的人都有机会触摸恒星工程',
      },
    ],
    autoResolve: false,
    probability: 0.55,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // === 以下为可重复事件 (6个) ===

  // 15. 建设事故（可重复）
  {
    id: 'dyson_builder_r01',
    stage: 'dyson_builder',
    type: 'negative',
    title: '戴森球建设事故',
    description: '一组正在安装的太阳能采集模块因为微陨石撞击发生了连锁脱落，三十七块模块像多米诺骨牌一样从安装位置脱离，坠入了太阳引力井。更糟糕的是，脱落的碎片击中了附近的施工平台，七名工程师受困在损坏的舱段中。',
    descriptionVariants: [
      '水星拆解区的一座大型质量驱动器发生了灾难性的结构失败，数万吨矿石偏离了预定轨道，以极高速度射入了太阳系内部航道。虽然没有击中任何殖民地或飞船，但事故暴露了建设流程中的严重安全隐患。',
      '戴森球区域的一台自复制建造机器人出现了程序错误，开始拆解已完成的模块来复制自身。在工程师们发现并介入之前，它已经拆毁了整整一个扇区的采集板——相当于三个月的建设成果付之东流。',
    ],
    choices: [
      {
        id: 'halt_and_review',
        text: '全面停工进行安全审查',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'assets', change: -100 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '安全第一，但每一天的停工都意味着巨大的能量损失',
      },
      {
        id: 'localized_fix',
        text: '局部修复，其他区域继续建设',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 1 }, { attribute: 'luck', change: -3 }],
          resourceEffects: [{ resource: 'assets', change: -60 }, { resource: 'minerals', change: -5 }],
          deathRisk: 0.02,
        },
        preview: '不能因噎废食，但要确保事故不再重演',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 5,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 16. 太阳活动干扰（可重复）
  {
    id: 'dyson_builder_r02',
    stage: 'dyson_builder',
    type: 'negative',
    title: '太阳活动异常',
    description: '太阳进入了一个异常活跃的周期，频繁的日冕物质抛射和耀斑爆发对戴森球建设区造成了严重干扰。高能粒子流不断轰击施工设备，多台机器人因辐射过量而失灵。建设进度被迫大幅放缓。',
    descriptionVariants: [
      '一次罕见的超级太阳黑子活动导致太阳磁场发生剧烈扰动，已安装的戴森球模块中有一部分失去了稳定轨道，开始向太阳方向漂移。紧急轨道修正消耗了大量燃料和时间。',
      '太阳风速度突然飙升到正常值的三倍，施工区域的辐射水平使得所有人类工程师必须撤离。只有自动化系统还在运作，但效率只有正常水平的四分之一。天体物理学家预计这种异常状态可能持续数年。',
    ],
    choices: [
      {
        id: 'shield_upgrade',
        text: '升级施工设备的辐射防护，硬扛过去',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'assets', change: -80 }],
        },
        preview: '与太阳共存，而不是等它安静下来',
      },
      {
        id: 'wait_cycle',
        text: '暂停近日区域建设，等待太阳活动平静',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -8 }],
        },
        preview: '大自然不可强求，恒星自有其脾气',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 5,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 17. 工程突破（可重复）
  {
    id: 'dyson_builder_r03',
    stage: 'dyson_builder',
    type: 'positive',
    title: '工程技术突破',
    description: '你的材料科学团队开发出了一种新型超导光伏材料，能量转化效率比现有材料提升了40%。这意味着同样数量的模块可以采集更多能量，或者用更少的模块达到原来的目标。戴森球工程的时间表可以大幅提前。',
    descriptionVariants: [
      '工程师们发明了一种利用太阳辐射压进行精密轨道定位的新方法，不再需要传统的推进剂。这项突破使得模块安装速度提升了三倍，而且定位精度提高了两个数量级。',
      '一位年轻的数学家提出了全新的戴森球结构拓扑方案，使得整体结构的应力分布更加均匀，所需材料总量减少了15%。这个方案在同行评审中获得了一致好评，被称为"自高斯以来最优雅的几何设计"。',
    ],
    choices: [
      {
        id: 'implement_breakthrough',
        text: '立即将新技术应用到建设中',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'spaceEnergy', change: 10 }, { resource: 'assets', change: -50 }],
        },
        preview: '每一次技术飞跃都让文明离星辰更近一步',
      },
      {
        id: 'patent_and_share',
        text: '将技术标准化后向全太阳系开放',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }, { resource: 'influence', change: 8 }],
        },
        preview: '知识共享加速了整个文明的技术基底',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 4,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 18. 劳动力管理（可重复）
  {
    id: 'dyson_builder_r04',
    stage: 'dyson_builder',
    type: 'neutral',
    title: '建设劳动力危机',
    description: '戴森球工程需要的劳动力远超预期，而太空工程师的培养周期很长。各殖民地开始抱怨他们的技术人才被戴森球项目"虹吸"走了，本地的基础设施维护和发展受到了严重影响。工会代表要求大幅提高太空工程师的薪资和福利。',
    descriptionVariants: [
      '第三批轮换的施工团队抵达建设区域后集体拒绝上岗，理由是前两批团队中有多人因辐射暴露而出现了健康问题。他们要求在健康保障措施得到全面升级之前，不会开始任何作业。项目进度面临严重延误。',
      '一场关于机器人权利的辩论在施工团队中引发了分裂。一些工程师认为高度智能化的施工机器人应该被视为"电子工人"并获得相应的权利保护，而另一些人则认为机器人只是工具。争论影响了人机协作的效率。',
    ],
    choices: [
      {
        id: 'improve_conditions',
        text: '大幅改善工作条件和薪酬，吸引更多人才',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'assets', change: -80 }, { resource: 'population', change: 2 }],
        },
        preview: '好的待遇是最好的招聘广告',
      },
      {
        id: 'automation_push',
        text: '加速全自动化建设，减少对人工的依赖',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'assets', change: -60 }],
        },
        preview: '未来的戴森球建设不应该需要人类亲自在太阳旁边作业',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    cooldown: 3,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 19. 超级工程供应链（可重复）
  {
    id: 'dyson_builder_r05',
    stage: 'dyson_builder',
    type: 'negative',
    title: '超级工程供应链瓶颈',
    description: '戴森球建设的原材料消耗速度超过了所有矿源的产能总和。水星拆解进度受限于质量驱动器的发射频率，小行星带的矿船航程过长，月球的钛矿储备正在见底。如果不能突破供应链瓶颈，工程进度将陷入停滞。',
    descriptionVariants: [
      '制造戴森球模块的轨道工厂群中，三座关键工厂因为冷却系统故障而同时停产。备件需要从小行星带运来，最快也需要六个月。与此同时，已经开采出的原材料正在堆积如山，但无法被加工成成品。',
      '一场罕见的小行星撞击事件摧毁了水星-戴森球建设区之间的主要运输中转站。这个中转站承担了整个工程45%的物资转运量，它的损失相当于切断了一条主动脉。重建至少需要一年。',
    ],
    choices: [
      {
        id: 'new_supply_routes',
        text: '开辟新的矿源和运输航线',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'minerals', change: 10 }, { resource: 'assets', change: -100 }],
        },
        preview: '供应链的冗余度是大工程的生命线',
      },
      {
        id: 'recycle_program',
        text: '建立太空回收体系，循环利用废弃材料',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'minerals', change: 5 }, { resource: 'techPoints', change: 8 }, { resource: 'assets', change: -50 }],
        },
        preview: '在太空中，每一克材料都不应该被浪费',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 4,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 20. 戴森球区域太空碎片问题（可重复）
  {
    id: 'dyson_builder_r06',
    stage: 'dyson_builder',
    type: 'negative',
    title: '建设区碎片危机',
    description: '戴森球建设区域的太空碎片密度已经达到了危险水平。施工过程中产生的金属碎片、废弃的包装材料和失效的设备碎片在太阳引力和辐射压的作用下形成了一条松散的碎片带。这条碎片带不断威胁着施工区域的安全，已有多台机器人被碎片击毁。',
    descriptionVariants: [
      '一场意外的太阳耀斑将建设区域内的一批轻质碎片加速到了极高速度。这些高速碎片像散弹一样扫过了一个施工扇区，造成了严重的模块损坏。清理和修复工作将耗费大量时间和资源。',
      '碎片监测系统报告：一块来源不明的大型金属残骸正沿着椭圆轨道向戴森球核心建设区域接近。轨道分析显示它可能是早期太空时代的某个废弃卫星被太阳引力捕获的。如果不拦截，它将在72小时后撞击已完成的模块群。',
    ],
    choices: [
      {
        id: 'active_debris_removal',
        text: '部署专用碎片清理舰队',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'assets', change: -60 }, { resource: 'spaceEnergy', change: -3 }],
        },
        preview: '保持建设区域的清洁是工程安全的基本功',
      },
      {
        id: 'magnetic_sweeper',
        text: '开发电磁碎片收集装置，化废为宝',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }, { resource: 'minerals', change: 3 }, { resource: 'assets', change: -40 }],
        },
        preview: '碎片也是材料——回收它们还能补充建设物资',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 4,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },
]
