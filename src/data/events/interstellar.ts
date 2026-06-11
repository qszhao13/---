import type { GameEvent } from '../../types/game'

export const interstellarEvents: GameEvent[] = [
  // 1. 推进技术选择
  {
    id: 'interstellar_001',
    stage: 'interstellar',
    type: 'critical',
    title: '星际推进技术抉择',
    description: '戴森球提供了近乎无限的能量，但如何把这些能量转化为星际航行的速度？你的物理学家团队提出了四种推进方案，每一种都代表着不同的技术路线和文明哲学。反物质引擎——能量密度最高但制造极其危险；聚变脉冲推进——成熟可靠但速度有限；曲速引擎——弯曲时空本身、理论上可以超光速但技术几乎是幻想；太阳帆——利用戴森球的激光阵列推动巨型光帆、简单优雅但只能单程。你将决定人类以怎样的方式走向群星。',
    choices: [
      {
        id: 'antimatter_drive',
        text: '反物质引擎——以湮灭之力驱动文明',
        effects: {
          specialFlag: 'antimatter_drive',
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'spaceEnergy', change: -20 }, { resource: 'assets', change: -500 }],
        },
        preview: '物质与反物质的湮灭——宇宙中最暴烈的能量释放，驱动你的星舰',
      },
      {
        id: 'fusion_pulse',
        text: '聚变脉冲推进——稳扎稳打的星际航行',
        effects: {
          specialFlag: 'fusion_drive',
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'spaceEnergy', change: -10 }, { resource: 'assets', change: -300 }],
        },
        preview: '聚变的脉搏推动星舰前行，缓慢但坚定',
      },
      {
        id: 'warp_drive_research',
        text: '曲速引擎——挑战物理学的极限',
        effects: {
          specialFlag: 'warp_drive',
          attributeEffects: [{ attribute: 'intelligence', change: 9 }, { attribute: 'ambition', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 30 }, { resource: 'spaceEnergy', change: -30 }, { resource: 'assets', change: -800 }],
          deathRisk: 0.02,
        },
        preview: '弯曲时空本身——如果成功，光速将不再是枷锁',
      },
      {
        id: 'solar_sail',
        text: '太阳帆——用戴森球的光芒推动星舰',
        effects: {
          specialFlag: 'solar_sail_drive',
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'spaceEnergy', change: -5 }, { resource: 'assets', change: -200 }],
        },
        preview: '光之帆在虚空中张开，承载着人类最优雅的远征',
      },
    ],
    autoResolve: false,
    probability: 0.9,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 2. 第一艘星际飞船命名与出发
  {
    id: 'interstellar_002',
    stage: 'interstellar',
    type: 'critical',
    title: '第一艘星际飞船',
    description: '太空船坞中，人类历史上第一艘星际飞船已经建造完毕。它比任何以往的飞船都要庞大——一座飞行的城市，承载着一万名殖民者和他们延续文明的一切。目的地是距离太阳系4.2光年的比邻星，那里已经确认存在一颗位于宜居带的行星。整个太阳系都在注视着这个时刻。你需要为这艘承载人类梦想的飞船命名。',
    choices: [
      {
        id: 'name_hope',
        text: '命名为"希望号"，启航！',
        effects: {
          specialFlag: 'launch_interstellar_ship',
          attributeEffects: [{ attribute: 'charisma', change: 7 }, { attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 20 }, { resource: 'population', change: -5 }, { resource: 'assets', change: -600 }, { resource: 'techPoints', change: 10 }],
        },
        preview: '"希望号"载着一万颗心脏驶入星海——从此人类是星际物种',
      },
      {
        id: 'name_pioneer',
        text: '命名为"先驱号"，向深空进发！',
        effects: {
          specialFlag: 'launch_interstellar_ship',
          attributeEffects: [{ attribute: 'ambition', change: 7 }, { attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 18 }, { resource: 'population', change: -5 }, { resource: 'assets', change: -600 }, { resource: 'techPoints', change: 10 }],
        },
        preview: '"先驱号"——这个名字将被铭刻在每一颗殖民星球的奠基石上',
      },
      {
        id: 'name_exodus',
        text: '命名为"远征号"，向比邻星出发！',
        effects: {
          specialFlag: 'launch_interstellar_ship',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 18 }, { resource: 'population', change: -5 }, { resource: 'assets', change: -600 }, { resource: 'techPoints', change: 10 }],
        },
        preview: '"远征号"破开虚空，人类的足迹终于延伸到了另一颗恒星',
      },
    ],
    autoResolve: false,
    probability: 0.85,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 3. 亚光速通讯延迟问题
  {
    id: 'interstellar_003',
    stage: 'interstellar',
    type: 'neutral',
    title: '光年之隔的沉默',
    description: '星际飞船出发后的第一年，你依然能收到近乎实时的通讯。但随着距离的增加，信号延迟从秒级变成了分钟级、小时级。当飞船越过一光年的标记时，一条简单的问候需要一年才能收到回复。通讯团队报告：我们正在失去与飞船的"对话能力"，只能发送和接收独立的信息包。星际社会的纽带正在被光速撕裂。',
    choices: [
      {
        id: 'quantum_comm_research',
        text: '全力研发量子纠缠通讯技术',
        effects: {
          specialFlag: 'quantum_communication',
          attributeEffects: [{ attribute: 'intelligence', change: 7 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'assets', change: -200 }],
        },
        preview: '如果量子纠缠真能传递信息，光速限制将被彻底打破',
      },
      {
        id: 'relay_network',
        text: '在星际航线上部署通讯中继站网络',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'assets', change: -150 }],
        },
        preview: '中继站不能加快光速，但能确保信号的可靠性',
      },
      {
        id: 'accept_delay',
        text: '接受延迟的现实，发展异步通讯文化',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 3 }],
        },
        preview: '也许星际文明本来就不需要实时对话——书信的时代再次降临',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 4. 曲速引擎突破
  {
    id: 'interstellar_004',
    stage: 'interstellar',
    type: 'positive',
    title: '曲速引擎原型测试',
    description: '研究了数十年之后，你的物理学家团队终于在实验室中实现了厘米级的时空弯曲。虽然离实用化还有很长的路，但这证明了阿库别瑞度量在现实中是可行的。首次测试中，一枚微型探测器在弯曲的时空气泡中"移动"了十米，而对外部观测者来说，这一过程是瞬间完成的。整个物理学界为之疯狂。',
    choices: [
      {
        id: 'scale_up_warp',
        text: '全力推进曲速引擎的大型化和实用化',
        effects: {
          specialFlag: 'warp_drive_prototype',
          attributeEffects: [{ attribute: 'intelligence', change: 9 }, { attribute: 'ambition', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 25 }, { resource: 'spaceEnergy', change: -20 }, { resource: 'assets', change: -400 }],
        },
        preview: '超光速航行不再是科幻——它是工程问题',
      },
      {
        id: 'cautious_development',
        text: '缓慢推进，充分理解时空弯曲的物理后果',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'assets', change: -200 }],
        },
        preview: '扭曲时空不是儿戏——我们需要确保不会撕裂现实本身',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'warp_drive', operator: '==', value: 'true' },
    ],
  },

  // 5. 世代飞船社会问题
  {
    id: 'interstellar_005',
    stage: 'interstellar',
    type: 'negative',
    title: '世代飞船的社会裂变',
    description: '星际飞船上诞生的第二代和第三代殖民者开始质疑整个航行的意义。他们从未见过地球，也不确定目的地是否真的宜居。飞船上的社会出现了严重的分裂：一派坚持完成使命到达目的地，另一派要求改变航向寻找更近的停靠点，还有一派认为飞船本身就应该成为永久的家园——他们不再需要任何行星。',
    choices: [
      {
        id: 'reinforce_mission',
        text: '发送长距离通讯加强使命教育，用太阳系的成就鼓舞他们',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'spaceEnergy', change: -3 }],
        },
        preview: '跨越光年的鼓励——你只能说话，他们收到时你可能已不在',
      },
      {
        id: 'ship_autonomy',
        text: '授权飞船社区自行决定命运',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: -3 }],
        },
        preview: '你无法控制光年之外的决定——放手本身就是一种智慧',
      },
      {
        id: 'second_ship',
        text: '加速建造第二艘星际飞船作为增援和备份',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'assets', change: -400 }, { resource: 'population', change: -3 }, { resource: 'techPoints', change: 5 }],
        },
        preview: '一艘船可能迷失，但两艘船能互相照应',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 6. 航行中的异常信号
  {
    id: 'interstellar_006',
    stage: 'interstellar',
    type: 'neutral',
    title: '奥尔特云中的低语',
    description: '星际飞船穿越太阳系外围的奥尔特云时，其深空扫描仪接收到了一组极其微弱但结构清晰的信号。信号来源位于一颗直径约50公里的冰质天体表面。初步分析显示，信号中包含了某种未知的数据编码格式——不像是自然现象，但也不完全像已知的人工信号。飞船指挥官请求你的指示：是否偏离航线前去调查？',
    choices: [
      {
        id: 'investigate_signal',
        text: '批准偏航调查，这可能是人类最重大的发现',
        effects: {
          specialFlag: 'oort_cloud_discovery',
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'spaceEnergy', change: -5 }],
          deathRisk: 0.01,
        },
        preview: '未知是最大的诱惑——奥尔特云中藏着什么秘密？',
      },
      {
        id: 'stay_course',
        text: '保持航线不变，使命优先',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: 3 }],
        },
        preview: '好奇心杀死猫——在星际航行中，偏航可能意味着灭亡',
      },
      {
        id: 'probe_investigation',
        text: '释放一艘无人探测器前去调查，飞船继续前进',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'assets', change: -30 }],
        },
        preview: '折中方案——不耽误主线任务，也不放弃探索机会',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 7. 第一批殖民者的告别
  {
    id: 'interstellar_007',
    stage: 'interstellar',
    type: 'neutral',
    title: '星际殖民者的最后告别',
    description: '星际飞船出发前的最后一天。一万名殖民者站在登船口，与他们的亲人做最后的拥抱。很多人知道这是永别——以亚光速航行的飞船需要几十年才能到达目的地，留在太阳系的亲人可能等不到那一天。一位老父亲紧紧握着即将登船的女儿的手，说："给那颗星球起个好名字。"整个太空港陷入了泪水和沉默。',
    choices: [
      {
        id: 'farewell_ceremony',
        text: '主持一场隆重的告别仪式，向全太阳系直播',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 7 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'influence', change: 12 }],
        },
        preview: '泪水和勇气交织——这一天将成为人类记忆中最动人的篇章',
      },
      {
        id: 'personal_goodbye',
        text: '亲自到登船口，与每一位殖民者握手道别',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 8 }],
        },
        preview: '一万次握手——你的手会酸，但你的心会记住每一张面孔',
      },
    ],
    autoResolve: false,
    probability: 0.65,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 8. 星际航行中的意外发现
  {
    id: 'interstellar_008',
    stage: 'interstellar',
    type: 'positive',
    title: '星际暗物质结构发现',
    description: '飞船的精密引力波探测器在星际空间中检测到了令人困惑的引力异常。数据分析后，科学团队做出了一个惊人的结论：他们发现了一种未知的暗物质结构——一条连接太阳系和比邻星的引力"隧道"。如果能理解并利用这种结构，可能彻底改变人类对星际航行的认知。',
    choices: [
      {
        id: 'study_structure',
        text: '全力研究这种暗物质结构',
        effects: {
          specialFlag: 'dark_matter_tunnel',
          attributeEffects: [{ attribute: 'intelligence', change: 9 }],
          resourceEffects: [{ resource: 'techPoints', change: 25 }],
        },
        preview: '暗物质的秘密可能是打开银河大门的钥匙',
      },
      {
        id: 'log_and_continue',
        text: '记录数据，留待后续科学家研究',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }],
        },
        preview: '科学发现需要时间消化，不必急于求成',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 9. 星际飞船上的人工生态圈危机
  {
    id: 'interstellar_009',
    stage: 'interstellar',
    type: 'negative',
    title: '飞船生态圈崩溃警报',
    description: '星际飞船上的封闭生态系统出现了严重问题：一种意外引入的真菌开始大规模侵蚀水培农场的作物。飞船上的食物储备只能维持三个月，而农场的修复至少需要六个月。船长发来紧急求助信号——但以目前的距离，任何物资补给都需要数年才能到达。',
    choices: [
      {
        id: 'emergency_instructions',
        text: '传输紧急生物防治方案，指导飞船自救',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }],
        },
        preview: '你的科学家们日夜不眠地编写方案——但光速也帮不了着急的人',
      },
      {
        id: 'cryo_survival',
        text: '建议部分船员进入冬眠以延长食物储备',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'techPoints', change: 3 }],
          deathRisk: 0.02,
        },
        preview: '让一部分人沉睡以拯救所有人——残酷但理性的选择',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 10. 目标星系先遣数据
  {
    id: 'interstellar_010',
    stage: 'interstellar',
    type: 'positive',
    title: '比邻星b的第一手数据',
    description: '先遣的冯诺依曼探测器终于从比邻星系统发回了第一批高分辨率数据。比邻星b确实存在液态水海洋、含氧大气层和稳定的磁场。更令人振奋的是，光谱分析显示大气中存在甲烷和臭氧的共存信号——这是生物活动的强烈指标。你面前的不仅是一颗宜居星球，而可能是一颗已经有生命的世界。',
    choices: [
      {
        id: 'proceed_colonization',
        text: '继续殖民计划，在不干扰原生生态的前提下建立定居点',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'colonies', change: 1 }],
        },
        preview: '与另一颗星球的生命共存——人类面临全新的伦理挑战',
      },
      {
        id: 'observation_only',
        text: '改为纯科研任务，不建立殖民地以保护原生生态',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'charisma', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'influence', change: 8 }],
        },
        preview: '文明的高度不在于占据了多少世界，而在于保护了多少世界',
      },
      {
        id: 'redirect_ship',
        text: '重新评估，如有必要改变目标星系',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -10 }, { resource: 'assets', change: -100 }],
        },
        preview: '改变航向意味着增加数十年的航行时间——但或许值得',
      },
    ],
    autoResolve: false,
    probability: 0.55,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 11. 星际航行中的时间稀释效应
  {
    id: 'interstellar_011',
    stage: 'interstellar',
    type: 'neutral',
    title: '时间稀释的代价',
    description: '星际飞船以0.3倍光速巡航，相对论效应使得飞船上的时间流逝比太阳系慢了约5%。这意味着飞船上的殖民者正在以略慢的速度衰老。这个看似微小的差异在几十年的航行中累积起来，导致了一个奇特的现象：飞船上出发时的同龄人在生物学上比太阳系的同龄人年轻了好几岁。这种"时间差"对家庭和社会关系产生了微妙而深刻的影响。',
    choices: [
      {
        id: 'time_sync_protocol',
        text: '建立时间同步协议，统一太阳系和飞船的计时系统',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }],
        },
        preview: '时间是相对的，但文明需要一个共同的心跳',
      },
      {
        id: 'dual_calendar',
        text: '承认"船历"和"太阳历"的共存',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 1 }],
        },
        preview: '两种时间，两种人生——这就是星际文明的常态',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 12. 太阳系统一与星际治理
  {
    id: 'interstellar_012',
    stage: 'interstellar',
    type: 'neutral',
    title: '星际治理框架',
    description: '随着人类文明扩展到多个恒星系统，一个根本性的治理问题出现了：跨恒星文明应该如何管理？光速延迟使得中央集权几乎不可能——你的命令传到比邻星需要四年，等回复再过四年。传统的政治模式在星际尺度上完全失效。',
    choices: [
      {
        id: 'autonomous_colonies',
        text: '赋予每个恒星系统完全的自治权',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: -5 }],
        },
        preview: '自治是星际文明的必然——你不能统治你看不到的世界',
      },
      {
        id: 'constitutional_framework',
        text: '制定星际宪法，规定所有人类殖民地必须遵守的基本原则',
        effects: {
          specialFlag: 'interstellar_constitution',
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }],
        },
        preview: '宪法跨越光年——人类的核心价值不会因距离而改变',
      },
      {
        id: 'ai_governance',
        text: '在每个恒星系统部署AI治理副本，执行统一政策',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'influence', change: 5 }],
        },
        preview: 'AI不受光速限制——但你能信任一个自主决策的AI代理人吗？',
      },
    ],
    autoResolve: false,
    probability: 0.55,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 13. 第一次恒星际贸易
  {
    id: 'interstellar_013',
    stage: 'interstellar',
    type: 'positive',
    title: '恒星际贸易的萌芽',
    description: '比邻星殖民地发回消息：他们在比邻星b上发现了一种太阳系不存在的超导矿物，其性能远超已知的任何材料。太阳系的科学家们对此极为渴望。问题是，以目前的航行速度，一次"贸易航行"的往返时间至少需要二十年。恒星际贸易在经济学上几乎不可行——除非交换的是绝对独一无二的资源或知识。',
    choices: [
      {
        id: 'trade_route',
        text: '开辟第一条恒星际贸易航线',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'minerals', change: 10 }, { resource: 'assets', change: -200 }, { resource: 'techPoints', change: 8 }],
        },
        preview: '二十年一次的贸易——每一船货物都价值连城',
      },
      {
        id: 'data_trade',
        text: '只进行知识和数据的光速交换，放弃物质贸易',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }],
        },
        preview: '在星际尺度上，信息是唯一可以光速传输的"商品"',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 14. 星际新人类
  {
    id: 'interstellar_014',
    stage: 'interstellar',
    type: 'neutral',
    title: '星际新物种的诞生',
    description: '在比邻星b的不同重力、不同光谱、不同大气条件下出生并成长的第一代人类已经成年。基因检测显示，他们的身体已经开始发生微妙但显著的适应性变化：皮肤色素改变以适应红矮星的光谱，骨骼密度调整以适应更高的重力，甚至肺部容量也发生了变化。从严格的生物学意义上说，他们正在成为一个新的人类亚种。',
    choices: [
      {
        id: 'embrace_evolution',
        text: '欢迎人类的多样化进化，这是适应宇宙的必然',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'influence', change: 5 }],
        },
        preview: '人类的未来不是一种形态，而是一片适应各种星球的森林',
      },
      {
        id: 'genetic_baseline',
        text: '推动基因干预以维持"人类基线"，防止物种分化',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'assets', change: -80 }],
        },
        preview: '物种统一是文明统一的前提——但谁有权定义"标准人类"？',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // === 以下为可重复事件 (6个) ===

  // 15. 航行事故（可重复）
  {
    id: 'interstellar_r01',
    stage: 'interstellar',
    type: 'negative',
    title: '星际航行事故',
    description: '星际飞船的主引擎之一出现了异常振动，工程师们怀疑是长期运行导致的金属疲劳。如果不修复，振动可能在数月内导致结构性损坏。但在星际空间中进行引擎检修意味着飞船必须减速，而减速的每一天都在延长航行时间。',
    descriptionVariants: [
      '飞船的防护磁场发生器出现了功率波动，短暂的磁场空隙让一束宇宙射线穿透了船体。幸运的是射线穿过的区域是一个无人的储物舱，但舱内的部分食品和药品因辐照而不得不废弃。船医对船员的辐射暴露进行了紧急评估。',
      '导航系统的主传感器阵列被一颗微型星际尘埃颗粒击中而损坏。备用系统仍在运作，但精度降低了一个数量级。在星际航行中，微小的航向偏差在数光年的距离上可能导致完全偏离目标。工程师们需要在无法停船的情况下修复传感器。',
    ],
    choices: [
      {
        id: 'emergency_repair',
        text: '执行紧急EVA修复作业',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'constitution', change: -3 }],
          resourceEffects: [{ resource: 'assets', change: -40 }, { resource: 'spaceEnergy', change: -3 }],
          deathRisk: 0.03,
        },
        preview: '在星际虚空中的舱外作业——人类工程师面临的终极考验',
      },
      {
        id: 'workaround',
        text: '使用备用系统绕过问题，延长修复时间窗口',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 3 }, { resource: 'assets', change: -20 }],
        },
        preview: '临时方案赢得了时间，但隐患依然存在',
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

  // 16. 与母星通讯（可重复）
  {
    id: 'interstellar_r02',
    stage: 'interstellar',
    type: 'neutral',
    title: '来自太阳系的信息包',
    description: '通讯系统接收到了来自太阳系的定期信息包。里面有家人的视频留言、太阳系的新闻摘要、最新的科技论文，以及太阳系联邦议会的政策更新。飞船上的所有人都围坐在通讯室里，看着那些因为光年延迟而略显过时的消息。有人笑了，有人哭了。',
    descriptionVariants: [
      '一封特殊的信息抵达了飞船：太阳系宣布了一项重大的技术突破——一种可以将通讯数据压缩万倍的新编码方式。但讽刺的是，由于这条消息本身是用旧编码发送的，飞船要等到下一个信息包才能收到新编码的解码器。在那之前，他们收到了一堆无法读取的高效压缩数据。',
      '今天收到的信息包里有一段意外的内容：飞船上一位殖民者出发时刚出生的孙子，发来了一段二十岁生日的庆祝视频。他站在月球基地的穹顶下，举着一块蛋糕，说："爷爷，生日快乐——虽然你收到的时候可能已经又过了好几个生日。我很好，月球也很好。"通讯室里久久无声。',
    ],
    choices: [
      {
        id: 'broadcast_to_ship',
        text: '将信息包向全船公开，让所有人分享来自家乡的消息',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 1 }],
        },
        preview: '来自光年之外的温暖——即使迟到了数年，依然温暖',
      },
      {
        id: 'selective_release',
        text: '筛选后释放，过滤掉可能引起恐慌或悲伤的内容',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: 1 }],
        },
        preview: '保护船员的心理健康比信息透明更重要——在太空中',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    repeatable: true,
    cooldown: 3,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 17. 飞船系统维护（可重复）
  {
    id: 'interstellar_r03',
    stage: 'interstellar',
    type: 'negative',
    title: '飞船系统老化',
    description: '星际飞船的水循环净化系统效率下降到了80%以下。在一艘依靠完美闭环维持生命的飞船上，任何系统效率的下降都可能引发连锁危机。维修团队对系统进行了检查，发现核心过滤膜已经开始降解——这种膜的设计寿命是五十年，而航行才过去了三十年。',
    descriptionVariants: [
      '飞船的人工重力旋转段发出了不祥的金属摩擦声。结构工程师在检查后面色凝重：旋转轴承的磨损速度超过了预期，如果不更换，重力段可能在十年内失效。问题是，备用轴承的尺寸与实际需要的不完全匹配。',
      '飞船的主计算机系统开始出现间歇性故障——计算结果偶尔出现微小的误差。AI诊断程序无法定位问题源头，只能确认是硬件老化导致的量子位衰减。在星际航行中，计算误差可能意味着航向偏差。工程师们需要找到一种在航行途中更换量子处理器的方法。',
    ],
    choices: [
      {
        id: 'field_repair',
        text: '利用船上材料进行现场维修和改造',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }, { resource: 'assets', change: -30 }],
        },
        preview: '太空中的工程师必须是万能的——没有零件就创造零件',
      },
      {
        id: 'reduce_load',
        text: '降低系统负载，延长剩余部件的使用寿命',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: -3 }],
        },
        preview: '降低生活品质来换取系统的稳定运行',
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

  // 18. 船员冲突（可重复）
  {
    id: 'interstellar_r04',
    stage: 'interstellar',
    type: 'negative',
    title: '飞船内部冲突',
    description: '飞船上两个最大的社区团体——"航行派"和"定居派"之间的矛盾激化了。航行派认为飞船应该不断航行，永远探索新的恒星系统；定居派则坚持按计划在目的地建立殖民地。今天，一次关于资源分配的会议演变成了肢体冲突，三人受伤。',
    descriptionVariants: [
      '飞船的农业区和工程区之间因为水资源分配问题爆发了严重争执。农业区认为食物生产应该获得优先供水权，而工程区反驳说没有他们维护的系统，农业区连运转都做不到。争论升级为相互的"断供"威胁——农业区说不给水就不给食物，工程区说不给尊重就不修东西。',
      '飞船上的一名有影响力的心理咨询师开始宣扬"回归主义"——主张飞船应该掉头返回太阳系。虽然大多数人知道这在能源上不可行，但她的言论在心理疲惫的船员中找到了共鸣。越来越多的人开始参加她组织的"回归祈愿会"，这种消极情绪正在侵蚀飞船的社会凝聚力。',
    ],
    choices: [
      {
        id: 'mediation',
        text: '远程发送调解建议，重申使命的重要性',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: 3 }],
        },
        preview: '隔着光年的劝和——言语的力量在于真诚，不在于距离',
      },
      {
        id: 'governance_reform',
        text: '建议飞船实施民主自治改革',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: -3 }],
        },
        preview: '让船员自己决定自己的事——你无法遥控一艘光年之外的飞船',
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

  // 19. 新恒星发现（可重复）
  {
    id: 'interstellar_r05',
    stage: 'interstellar',
    type: 'positive',
    title: '新恒星系统发现',
    description: '冯诺依曼探测器网络传回了一颗此前未知的G型恒星的详细数据。这颗距离太阳系12光年的恒星拥有至少三颗岩质行星，其中两颗位于宜居带内。大气光谱显示存在水蒸气和氧气的迹象。这可能是人类下一个殖民目标。',
    descriptionVariants: [
      '一颗距离当前航线仅2光年的红矮星被发现拥有一个异常稳定的行星系统。六颗行星整齐地排列在轨道共振中，其中一颗超级地球拥有浓厚的大气层。虽然红矮星的耀斑活动可能对宜居性不利，但这种行星系统的稳定性令天文学家们着迷。',
      '探测器在银河系旋臂的边缘发现了一颗孤独的流浪行星——一颗没有恒星母星的巨型气态行星。它的卫星系统中有一颗卫星拥有地下海洋和火山活动。这不是典型的殖民目标，但作为星际航线上的"驿站"，它的价值不可估量。',
    ],
    choices: [
      {
        id: 'plan_expedition',
        text: '将其列为下一阶段的探索目标，规划远征计划',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'starSystems', change: 1 }],
        },
        preview: '又一颗可能的家园加入了人类的星图',
      },
      {
        id: 'send_probe',
        text: '派遣专用探测器前去详细勘察',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }, { resource: 'assets', change: -50 }],
        },
        preview: '在踏上新世界之前，先用眼睛看清它',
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

  // 20. 星际信仰与哲学运动（可重复）
  {
    id: 'interstellar_r06',
    stage: 'interstellar',
    type: 'neutral',
    title: '星际信仰浪潮',
    description: '当人类望向星际虚空的深处时，一种新的精神运动在太阳系和星际飞船上同时萌生。它不是传统宗教，而是一种被称为"宇宙意识"的哲学信仰——信奉者认为宇宙本身是有意识的，而人类的星际扩张是宇宙通过生命来认识自身的过程。这个信仰的追随者越来越多，并开始影响政治决策。',
    descriptionVariants: [
      '星际飞船上的第二代殖民者中出现了一个自称"虚空修士"的群体。他们每天花数小时注视飞船外的星空进行冥想，声称能在恒星的光芒中感受到某种智慧的存在。他们的行为引发了心理健康方面的担忧，但也有认知科学家认为这种"宇宙冥想"可能真的改变了大脑的某些结构。',
      '一位著名的星际物理学家发表了一篇惊人的论文，用数学方法论证宇宙的基本常数似乎是被"精细调节"过的，以确保生命和意识的出现。这篇论文引发了科学界和哲学界的大地震。有人认为这证明了某种高维度智慧的存在，有人则认为这只是人择原理的变体。争论的热度甚至超过了最近的技术突破。',
    ],
    choices: [
      {
        id: 'embrace_philosophy',
        text: '尊重并适度支持新的精神探索',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 3 }],
        },
        preview: '文明不仅需要技术进步，也需要精神的成长',
      },
      {
        id: 'rational_stance',
        text: '坚持科学理性主义，不鼓励未经验证的信仰',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: -3 }],
          resourceEffects: [{ resource: 'techPoints', change: 3 }],
        },
        preview: '星辰大海需要的是望远镜，不是祈祷',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 5,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },
]
