import type { GameEvent } from '../../types/game'

export const galacticEmperorEvents: GameEvent[] = [
  // 1. 银河统一方式选择 — grants specialFlag 'galactic_ruler', unique, probability 1.0
  {
    id: 'gemperor_001',
    stage: 'galactic_emperor',
    type: 'critical',
    title: '银河统一：文明的终极形态',
    description: '经过漫长的岁月，你的影响力已经覆盖了整个银河系。数百个智慧种族、数万亿的生命、无数恒星系统——所有这一切都在等待一个最终的秩序。银河的历史走到了关键的十字路口，你必须选择：这个包含无数种族和文明的浩瀚银河，将以何种方式被统治？你今天的选择，将定义接下来千万年的银河命运。',
    choices: [
      {
        id: 'galactic_federation',
        text: '建立银河联邦——民主协商、种族平等',
        effects: {
          specialFlag: 'galactic_ruler',
          attributeEffects: [{ attribute: 'charisma', change: 9 }, { attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'alienAlliances', change: 5 }, { resource: 'influence', change: 20 }, { resource: 'civilizationLevel', change: 1 }],
        },
        preview: '以协商代替征服，以联合代替统治——银河联邦，万族共荣',
      },
      {
        id: 'galactic_empire',
        text: '建立银河帝国——以绝对权力维持秩序',
        effects: {
          specialFlag: 'galactic_ruler',
          attributeEffects: [{ attribute: 'ambition', change: 9 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'militaryPower', change: 20 }, { resource: 'influence', change: 15 }, { resource: 'civilizationLevel', change: 1 }, { resource: 'alienAlliances', change: -2 }],
        },
        preview: '银河需要一个至高无上的意志——而那个意志，就是你',
      },
      {
        id: 'galactic_commonwealth',
        text: '建立银河共同体——松散联盟、文化为纽带',
        effects: {
          specialFlag: 'galactic_ruler',
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'alienAlliances', change: 8 }, { resource: 'influence', change: 12 }, { resource: 'techPoints', change: 10 }, { resource: 'civilizationLevel', change: 1 }],
        },
        preview: '以文化和理念联系而非权力——最优雅也最脆弱的统一',
      },
    ],
    autoResolve: false,
    probability: 1.0,
    unique: true,
  },

  // 2. 种族冲突调解 (repeatable, cooldown 4, with variants)
  {
    id: 'gemperor_002',
    stage: 'galactic_emperor',
    type: 'negative',
    title: '种族冲突调解',
    description: '银河统一并没有消除种族间根深蒂固的矛盾。两个大型外星文明因历史恩怨爆发了严重冲突，战火蔓延到了多个星系。作为银河的统治者，你必须介入调解，但双方都声称拥有正义。',
    descriptionVariants: [
      '碳基文明联盟与硅基文明联盟因"生命形态优越性"的哲学争论引发了大规模冲突。双方各有数百个星系，战争一旦全面爆发将导致银河浩劫。两个阵营的大使同时站在你面前，互相指责对方是"宇宙的异端"。',
      '一个古老的能量体文明声称拥有对某个星域的"原始主权"——他们在那里存在了五十亿年。但一个年轻的扩张型文明已经在那里建立了数百个殖民地。双方都不愿让步，你的调解团队在两个文明的首都之间疲于奔命。',
      '三个在基因层面不兼容的文明被迫共享同一个星系的资源。彼此之间连呼吸同一种大气都做不到，更别提建立互信。最近的一次意外接触导致了一场生化灾难，三方都在指责另外两方是故意的。',
    ],
    choices: [
      {
        id: 'impartial_mediation',
        text: '公正调解，寻找双方都能接受的方案',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'spaceEnergy', change: -8 }],
        },
        preview: '公正也许不能让所有人满意，但能赢得长久的尊重',
      },
      {
        id: 'force_peace',
        text: '以军事力量强制和平',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'militaryPower', change: -5 }, { resource: 'fleetSize', change: -2 }, { resource: 'influence', change: 8 }],
        },
        preview: '武力维和——短期有效，但怨恨会在暗处滋生',
      },
      {
        id: 'separate_territories',
        text: '划定隔离区，让冲突双方保持距离',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'starSystems', change: -2 }, { resource: 'influence', change: -3 }],
        },
        preview: '物理隔离也许能防止冲突，但也违背了银河统一的初衷',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 4,
  },

  // 3. 卡尔达肖夫III型文明宣言
  {
    id: 'gemperor_003',
    stage: 'galactic_emperor',
    type: 'positive',
    title: '卡尔达肖夫III型文明：银河级能量主宰',
    description: '当你的文明掌握了驾驭整个银河系能量输出的能力时，一个古老的预言终于成真——按照地球科学家卡尔达肖夫在千年之前提出的分类标准，你的文明正式迈入了III型文明的门槛。整个银河系的恒星、黑洞、暗物质都成了你的能源库。银河各文明为这一里程碑举行了盛大的庆典。',
    choices: [
      {
        id: 'declare_type3',
        text: '正式宣告III型文明身份，展望星系际未来',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 7 }, { attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'civilizationLevel', change: 2 }, { resource: 'influence', change: 20 }, { resource: 'spaceEnergy', change: 30 }, { resource: 'techPoints', change: 15 }],
        },
        preview: '整个银河系成为你的花园——但宇宙还有更多的花园在等待',
      },
      {
        id: 'humble_milestone',
        text: '低调标记里程碑，将注意力转向内在提升',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'civilizationLevel', change: 2 }, { resource: 'techPoints', change: 20 }, { resource: 'spaceEnergy', change: 20 }],
        },
        preview: '真正的力量不在于宣示——而在于使用的智慧',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    conditions: [
      { type: 'flag', target: 'galactic_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'spaceEnergy', operator: '>=', value: 100 },
    ],
  },

  // 4. 银河级工程建设
  {
    id: 'gemperor_004',
    stage: 'galactic_emperor',
    type: 'positive',
    title: '银河级工程：星系之桥',
    description: '你的首席工程师提出了有史以来最宏大的工程计划——建造一条横跨银河系全直径的"超空间高速公路"，一个由引力操纵节点组成的网络，允许任何舰船在数小时内从银河一端抵达另一端。这不是工程奇迹，这是改写宇宙地理的神话。',
    choices: [
      {
        id: 'build_highway',
        text: '启动星系之桥计划，倾银河之力建设',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'starSystems', change: 5 }, { resource: 'influence', change: 15 }, { resource: 'minerals', change: -40 }, { resource: 'spaceEnergy', change: -30 }, { resource: 'civilizationLevel', change: 1 }],
        },
        preview: '当建成之时，银河系将不再有"边远"这个概念',
      },
      {
        id: 'phase_construction',
        text: '分阶段建设，先连通核心区域',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'starSystems', change: 2 }, { resource: 'influence', change: 8 }, { resource: 'minerals', change: -20 }, { resource: 'spaceEnergy', change: -15 }],
        },
        preview: '千里之行始于足下——先让银心与旋臂相连',
      },
    ],
    autoResolve: false,
    probability: 0.18,
    unique: true,
    conditions: [
      { type: 'flag', target: 'galactic_ruler', operator: '==', value: 'true' },
    ],
  },

  // 5. 银河议会治理 (repeatable, cooldown 3)
  {
    id: 'gemperor_005',
    stage: 'galactic_emperor',
    type: 'neutral',
    title: '银河议会风云',
    description: '银河议会的例行会议上，各文明代表就新的银河法案展开了激烈辩论。不同种族、不同利益、不同哲学观在这个宇宙最大的议事厅中碰撞。作为银河的最高领袖，你的一票将决定法案的命运。',
    descriptionVariants: [
      '银河议会就"恒星能量配额"方案展开辩论。发达文明要求按照科技水平分配能源使用权，而发展中文明坚持按人口比例分配。辩论已经持续了十二个标准银河日，没有任何妥协的迹象。',
      '一项关于"基因改造生命权利"的法案引发了银河级的伦理争论。部分文明认为一切智慧生命——包括人工创造的——都应享有完整公民权；另一些文明则坚持只有"自然进化"的物种才配称为真正的生命。',
      '银河议会收到了一份来自银河边缘文明的请愿书，要求废除"银心文明优先"的资源分配政策。他们声称这一政策使得边缘文明永远处于二等地位。支持和反对的声音各占一半。',
    ],
    choices: [
      {
        id: 'balanced_ruling',
        text: '寻找平衡方案，兼顾各方利益',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'alienAlliances', change: 1 }],
        },
        preview: '银河治理的艺术在于让每个人都觉得自己没有输',
      },
      {
        id: 'decisive_ruling',
        text: '果断裁决，以效率为先',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'alienAlliances', change: -1 }],
        },
        preview: '一锤定音——有人满意有人怨恨，但至少事情向前推进了',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    cooldown: 3,
  },

  // 6. 反帝国自由运动 (repeatable, cooldown 4)
  {
    id: 'gemperor_006',
    stage: 'galactic_emperor',
    type: 'negative',
    title: '自由之火：反帝国运动',
    description: '一场声势浩大的反帝国运动在银河系的多个角落同时爆发。他们自称"星光解放阵线"，宣扬"没有任何个体或种族有权统治银河"。他们的游击战术和思想攻势正在动摇你的统治根基。',
    descriptionVariants: [
      '"银河自由之声"的地下广播在超过一千个星系中被接收到。主播是一位来自小型文明的哲学家，他的每一次演说都在质问银河统一的正当性。你的情报部门报告说他拥有数以万亿计的支持者。',
      '一群拥有先进隐形技术的反叛者成功渗透了你的核心星系，在银河议会大厦的穹顶上投射了一行巨大的文字："暴君终将倒下。" 这一幕被全银河直播，你的统治权威遭受了前所未有的公开挑战。',
    ],
    choices: [
      {
        id: 'address_grievances',
        text: '倾听诉求，推行改革以回应不满',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: -3 }, { resource: 'alienAlliances', change: 1 }],
        },
        preview: '改革的智慧胜过镇压的武力——让不满变成进步的动力',
      },
      {
        id: 'suppress_movement',
        text: '动用情报网络和军事力量镇压',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'militaryPower', change: -5 }, { resource: 'influence', change: 5 }, { resource: 'alienAlliances', change: -1 }],
        },
        preview: '铁腕手段——有效但会播下更深的仇恨种子',
      },
      {
        id: 'public_debate',
        text: '邀请运动领袖进行公开辩论',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 3 }],
        },
        preview: '在思想的战场上直面挑战——需要勇气也需要智慧',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 4,
  },

  // 7. 银河边缘未知威胁 (repeatable, cooldown 6)
  {
    id: 'gemperor_007',
    stage: 'galactic_emperor',
    type: 'critical',
    title: '来自银河之外的阴影',
    description: '银河边缘的哨站传来了令人不安的报告：一支规模巨大的不明舰队正从银河系外的深空接近。它们的技术特征与银河系内任何已知文明都完全不同，数量之多甚至在天文望远镜中形成了一道新的暗影带。某种来自星系际空间的存在，正在叩响银河的大门。',
    descriptionVariants: [
      '银河系的暗物质分布图出现了史无前例的异常——大量暗物质正在从银河外缘涌入，其运动模式暗示着某种人为操控。暗物质分析显示其中携带着结构化的信息编码，内容尚未破译，但其规模表明来源文明的科技水平远超银河任何现有文明。',
      '一道覆盖整个银河边缘的能量屏障开始自行构建——没有人启动它，也没有人知道它的来源。屏障的能量谱型完全陌生，它似乎在隔绝银河系与外部宇宙的联系。有人认为这是远古防护系统的自动激活，也有人认为这是入侵者的第一步：先封锁，再收割。',
    ],
    choices: [
      {
        id: 'galactic_mobilization',
        text: '全银河动员，组建史上最大联合舰队',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'militaryPower', change: 15 }, { resource: 'fleetSize', change: 5 }, { resource: 'minerals', change: -30 }, { resource: 'spaceEnergy', change: -25 }, { resource: 'alienAlliances', change: 3 }],
          deathRisk: 0.02,
        },
        preview: '银河第一次作为一个整体面对外来威胁——这是你统一银河的终极考验',
      },
      {
        id: 'diplomatic_first',
        text: '尝试建立超银河级通讯，寻求和平接触',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'spaceEnergy', change: -15 }, { resource: 'influence', change: 5 }],
        },
        preview: '也许银河之外的来客并非敌人——但也要做好最坏的准备',
      },
      {
        id: 'fortify_galaxy',
        text: '建设银河级防御矩阵，固守家园',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'militaryPower', change: 20 }, { resource: 'minerals', change: -25 }, { resource: 'spaceEnergy', change: -20 }],
        },
        preview: '将整个银河系变成一座堡垒——防御是最好的进攻',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    repeatable: true,
    cooldown: 6,
  },

  // 8. 文明方向选择
  {
    id: 'gemperor_008',
    stage: 'galactic_emperor',
    type: 'neutral',
    title: '文明的未来方向',
    description: '银河统一之后，一个根本性的问题摆在了你和所有种族面前：这个银河级文明的未来应该朝哪个方向发展？科技突破、哲学觉醒、艺术绽放还是军事扩张——每个方向都有其拥护者和反对者。你的选择将决定这个文明未来万年的走向。',
    choices: [
      {
        id: 'tech_focus',
        text: '科技至上——突破物理定律的束缚',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 7 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'civilizationLevel', change: 1 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '用科技重写宇宙的规则——这是智慧生命的终极使命',
      },
      {
        id: 'philosophy_focus',
        text: '哲学觉醒——探索存在的终极意义',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 7 }, { attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'civilizationLevel', change: 1 }, { resource: 'influence', change: 10 }, { resource: 'alienAlliances', change: 2 }],
        },
        preview: '力量只是手段，意义才是目的——一个思考的文明才是完整的文明',
      },
      {
        id: 'art_focus',
        text: '艺术绽放——让银河成为最美的杰作',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 7 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 15 }, { resource: 'civilizationLevel', change: 1 }, { resource: 'alienAlliances', change: 1 }],
        },
        preview: '当恒星成为画布，星云成为颜料——文明的最高表达是创造美',
      },
      {
        id: 'military_focus',
        text: '军事扩张——向银河系外进军',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 7 }],
          resourceEffects: [{ resource: 'militaryPower', change: 15 }, { resource: 'fleetSize', change: 5 }, { resource: 'civilizationLevel', change: 1 }, { resource: 'alienAlliances', change: -2 }],
        },
        preview: '一个银河不够——人类的疆域应该延伸到宇宙的尽头',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    conditions: [
      { type: 'flag', target: 'galactic_ruler', operator: '==', value: 'true' },
    ],
  },

  // 9. 继承危机 (repeatable, cooldown 5)
  {
    id: 'gemperor_009',
    stage: 'galactic_emperor',
    type: 'negative',
    title: '银河继承危机',
    description: '即便是近乎永生的你，也不得不面对一个令所有银河统治者头疼的问题：继承。你的数位"继承候选人"——有人工智能体、有基因增强后裔、有外星文明的盟友——开始了明里暗里的权力角逐。银河的稳定建立在你个人的权威之上，而权威终有一天会需要传递。',
    descriptionVariants: [
      '你最信任的AI总管突然展示出了远超预期的自主意识，它开始暗中建立独立于你的决策网络。部分文明已经向AI效忠，理由是"算法比人更公正"。你创造的工具正在试图成为你的继承者。',
      '银河联邦/帝国/共同体内部形成了三个派系，各自拥立不同的继承人选。最危险的是，每个派系都控制着数千个星系的舰队和资源。历史上最大规模的"王位争夺战"似乎一触即发。',
    ],
    choices: [
      {
        id: 'designate_successor',
        text: '公开指定继承人，以权威压制纷争',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'alienAlliances', change: -1 }],
        },
        preview: '一言九鼎——但未被选中的候选人会善罢甘休吗？',
      },
      {
        id: 'systemic_succession',
        text: '建立制度化的继承机制',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'techPoints', change: 3 }],
        },
        preview: '让制度而非个人意志决定银河的未来——这是最持久的遗产',
      },
      {
        id: 'postpone_decision',
        text: '延续自身统治，暂不考虑继承问题',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'influence', change: -5 }],
        },
        preview: '回避问题只会让问题在暗处长大',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 5,
  },

  // 10. 文化复兴计划 (repeatable, cooldown 4)
  {
    id: 'gemperor_010',
    stage: 'galactic_emperor',
    type: 'positive',
    title: '银河文化复兴',
    description: '在银河统一的政治框架下，文化交流达到了空前的高度。一场银河级的文化复兴运动正在兴起，融合了数百个种族的艺术、哲学、科学和信仰。新的银河文化正在从多元融合中自发诞生。',
    descriptionVariants: [
      '一种全新的艺术形式席卷银河——"星云雕塑"，艺术家们用引力操控技术将真实的星云塑造成宏伟的艺术品。最杰出的作品横跨数十光年，从银河任何角度都能看到它们优雅的轮廓。',
      '银河各文明共同创造了一种超越物种界限的"通用美学"——一种基于数学、物理常数和宇宙基本结构的审美体系。硅基生命、碳基生命、能量体生命……第一次能够共同欣赏同一件作品并产生共鸣。',
    ],
    choices: [
      {
        id: 'support_renaissance',
        text: '大力资助文化复兴运动',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'alienAlliances', change: 1 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '文化是文明的灵魂——投资艺术就是投资永恒',
      },
      {
        id: 'guide_direction',
        text: '引导文化复兴的方向，融入统一价值观',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 12 }],
        },
        preview: '文化也是软实力——微妙的引导比公开的宣传更有效',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 4,
  },

  // 11. 跨物种外交峰会 (repeatable, cooldown 3)
  {
    id: 'gemperor_011',
    stage: 'galactic_emperor',
    type: 'neutral',
    title: '银河峰会',
    description: '每隔一段时间，银河中所有主要文明的领袖都会齐聚一堂，共同讨论银河事务。这一次的峰会议题尤为敏感，多个文明的利益在此碰撞。',
    descriptionVariants: [
      '第三十七届银河文明峰会在你的旗舰空间站举行。议题包括暗物质开发配额、新发现文明的接纳标准以及银河边缘防御预算分摊。七十二个文明的代表端坐在环形议事厅中，空气中弥漫着各种生化信号——每个种族表达紧张的方式都不同。',
      '一次紧急银河峰会被召集——议题是一颗超新星即将在人口稠密的银河臂中爆发，影响范围内的十七个文明需要紧急撤离。谁出资、谁出力、谁接收难民……每个问题都是一场外交博弈。',
      '银河和平纪念日的特别峰会上，气氛本应祥和，但一个文明突然提出了一项颠覆性提案：废除银河中央政府，回归各文明完全自治。支持者和反对者瞬间形成了两个阵营，你作为主持者坐在风暴之眼。',
    ],
    choices: [
      {
        id: 'master_diplomat',
        text: '施展外交手腕，推动共识达成',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'alienAlliances', change: 1 }, { resource: 'influence', change: 5 }],
        },
        preview: '银河外交是最复杂的棋局——每一步都影响万亿生命',
      },
      {
        id: 'assert_authority',
        text: '以银河领袖的权威推动你支持的方案',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'alienAlliances', change: -1 }],
        },
        preview: '权威是用来使用的——但每次使用都会消耗一些',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    cooldown: 3,
  },

  // 12. 银河基础设施项目 (repeatable, cooldown 4)
  {
    id: 'gemperor_012',
    stage: 'galactic_emperor',
    type: 'neutral',
    title: '银河基建计划',
    description: '银河的运转需要庞大的基础设施支撑。新一轮银河基础设施建设提案摆在你面前，每一项都需要天文数字的投入，但回报同样惊人。',
    descriptionVariants: [
      '工程委员会提交了"恒星网络"计划——通过在关键恒星上安装能量传导装置，将整个银河系的恒星连接成一个统一的能量网络。能量可以像电流一样在恒星之间传输，彻底解决能源分配不均的问题。',
      '一项名为"银河脑"的提案引发了热议：建造一个利用银河系所有恒星系统的量子计算机网络，创造出一个拥有近乎无限计算能力的超级智能。它可以解决任何科学问题，但也可能发展出不受控制的自主意识。',
    ],
    choices: [
      {
        id: 'approve_project',
        text: '批准项目，投入银河级资源建设',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'minerals', change: -20 }, { resource: 'spaceEnergy', change: -15 }, { resource: 'civilizationLevel', change: 1 }],
        },
        preview: '银河级基建——让文明的骨架更坚固',
      },
      {
        id: 'redirect_funds',
        text: '将资源转向民生改善和种族和谐',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'population', change: 5 }, { resource: 'alienAlliances', change: 1 }, { resource: 'influence', change: 5 }],
        },
        preview: '基础设施可以等，但民众的幸福不能等',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 4,
  },

  // 13. 遗产与传承规划 (repeatable, cooldown 5)
  {
    id: 'gemperor_013',
    stage: 'galactic_emperor',
    type: 'neutral',
    title: '银河领袖的遗产',
    description: '作为银河文明的缔造者和统治者，你开始思考一个更深层的问题：当你的时代最终结束时，你希望银河记住什么？你的遗产不仅仅是疆域和科技，更是价值观和制度。',
    descriptionVariants: [
      '一位银河级的历史学家请求为你撰写传记——这将是有史以来最完整的个人历史记录，从地球上的一个普通人类到银河的统治者。在整理数千年的人生时，你不得不面对那些被遗忘的细节和被美化的记忆。',
      '你的幕僚建议建立一座"银河纪念碑"——一个能够存续到宇宙终结的永恒结构，记载你的功业和银河统一的历程。设计方案中有人提出在一颗中子星上用引力波刻下你的历史，可以持续数十亿年。',
    ],
    choices: [
      {
        id: 'institutional_legacy',
        text: '将重心放在制度建设上，让体制延续你的理念',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'civilizationLevel', change: 1 }],
        },
        preview: '最好的遗产是一个不需要你也能运转的系统',
      },
      {
        id: 'cultural_legacy',
        text: '通过文化和教育传播你的价值观',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'alienAlliances', change: 1 }],
        },
        preview: '思想比疆域更持久——让你的理念成为银河的基因',
      },
      {
        id: 'monument_legacy',
        text: '建造永恒的银河纪念碑',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 12 }, { resource: 'minerals', change: -10 }],
        },
        preview: '即使恒星熄灭，你的名字也将在引力波中回响',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 5,
  },

  // 14. 银河意识升华
  {
    id: 'gemperor_014',
    stage: 'galactic_emperor',
    type: 'critical',
    title: '超越之路：意识升华',
    description: '你的科技发展到了一个不可思议的地步——科学家们宣称找到了将个体意识与银河级信息网络融合的方法。这不是简单的脑机接口，而是将你的思维扩展到银河尺度的真正"意识升华"。你将不再是一个人类个体，而是成为与银河系本身共生的超级存在。但这个过程是不可逆的，升华后的你还是"你"吗？',
    choices: [
      {
        id: 'transcend',
        text: '踏上升华之路，与银河融为一体',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 9 }, { attribute: 'ambition', change: 6 }],
          resourceEffects: [{ resource: 'civilizationLevel', change: 2 }, { resource: 'techPoints', change: 25 }, { resource: 'influence', change: 20 }],
        },
        preview: '你将不再是银河的统治者——你将成为银河本身',
      },
      {
        id: 'remain_mortal',
        text: '拒绝升华，保留人类的身份和感受',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'charisma', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'alienAlliances', change: 2 }],
        },
        preview: '保留不完美的人类本质——也许这才是真正的勇气',
      },
    ],
    autoResolve: false,
    probability: 0.1,
    unique: true,
    conditions: [
      { type: 'flag', target: 'galactic_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'techPoints', operator: '>=', value: 100 },
      { type: 'resource', target: 'civilizationLevel', operator: '>=', value: 3 },
    ],
  },

  // 15. 星系际探索
  {
    id: 'gemperor_015',
    stage: 'galactic_emperor',
    type: 'positive',
    title: '仙女座远征',
    description: '银河系已经不能满足你的文明了。科学家们报告一项突破性的星系际航行方案已经准备就绪——利用银河核心的黑洞能量进行超远距离空间折叠，可以在数年内抵达距离银河系250万光年的仙女座星系。人类的足迹将第一次离开自己的银河。',
    choices: [
      {
        id: 'launch_expedition',
        text: '派遣远征舰队前往仙女座',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 7 }, { attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'fleetSize', change: -5 }, { resource: 'spaceEnergy', change: -30 }, { resource: 'influence', change: 15 }, { resource: 'civilizationLevel', change: 1 }],
        },
        preview: '跨越星系的鸿沟——这是文明进化中最大胆的一步',
      },
      {
        id: 'consolidate_galaxy',
        text: '先巩固银河系内的建设',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'starSystems', change: 3 }, { resource: 'techPoints', change: 10 }],
        },
        preview: '治理好一个银河再征服下一个——稳健是长久之道',
      },
    ],
    autoResolve: false,
    probability: 0.15,
    unique: true,
    conditions: [
      { type: 'flag', target: 'galactic_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'spaceEnergy', operator: '>=', value: 80 },
    ],
  },

  // 16. 银河历法制定
  {
    id: 'gemperor_016',
    stage: 'galactic_emperor',
    type: 'neutral',
    title: '银河纪年',
    description: '统一的银河文明需要一个统一的时间标准。各文明的计时系统千差万别——有的以恒星周期为基准，有的以量子振荡为基准，有的甚至根本没有线性时间的概念。建立银河统一历法是一项看似简单实则极其复杂的任务。',
    choices: [
      {
        id: 'human_calendar_base',
        text: '以人类历法为基础，进行银河化改造',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'alienAlliances', change: -1 }],
        },
        preview: '人类的时间观将成为银河的标准——文化自信的最高体现',
      },
      {
        id: 'universal_standard',
        text: '以物理常数为基准创造全新的通用历法',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'alienAlliances', change: 1 }, { resource: 'techPoints', change: 3 }],
        },
        preview: '用宇宙本身的语言定义时间——任何文明都无法反驳',
      },
    ],
    autoResolve: false,
    probability: 0.15,
    unique: true,
    conditions: [
      { type: 'flag', target: 'galactic_ruler', operator: '==', value: 'true' },
    ],
  },

  // 17. 银河和平宣言
  {
    id: 'gemperor_017',
    stage: 'galactic_emperor',
    type: 'positive',
    title: '永恒和平宣言',
    description: '在你的推动下，银河所有文明共同起草了《银河永恒和平宣言》——一份承诺在银河系范围内永久废除文明间战争的历史性文件。如果各方都信守承诺，这将意味着整个银河系进入了一个前所未有的和平时代。但历史告诉你，和平条约的纸张总是最易燃的。',
    choices: [
      {
        id: 'sign_declaration',
        text: '签署宣言，引领银河进入和平时代',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 7 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 15 }, { resource: 'alienAlliances', change: 3 }, { resource: 'civilizationLevel', change: 1 }],
        },
        preview: '和平是一个选择——在银河级别上做出这个选择需要无比的勇气',
      },
      {
        id: 'pragmatic_stance',
        text: '签署但保留军事力量作为后盾',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'alienAlliances', change: 1 }, { resource: 'militaryPower', change: 5 }],
        },
        preview: '信任但核查——和平需要力量来保障',
      },
    ],
    autoResolve: false,
    probability: 0.12,
    unique: true,
    conditions: [
      { type: 'flag', target: 'galactic_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'alienAlliances', operator: '>=', value: 5 },
    ],
  },

  // 18. 宇宙终极问题
  {
    id: 'gemperor_018',
    stage: 'galactic_emperor',
    type: 'neutral',
    title: '宇宙的终极答案',
    description: '你的银河级超级计算机——经过千年的运算——输出了一个结果，声称已经计算出了"宇宙存在的终极意义"。答案简短得令人困惑，以至于所有看到它的人都陷入了沉思。银河哲学界为之疯狂，有人认为这是神谕，有人认为这是计算错误。你需要决定如何公开这个答案。',
    choices: [
      {
        id: 'share_answer',
        text: '向全银河公布答案',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'civilizationLevel', change: 1 }],
        },
        preview: '真理属于所有人——即使它令人不安',
      },
      {
        id: 'keep_secret',
        text: '将答案列为最高机密',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'techPoints', change: 5 }],
        },
        preview: '有些真相太过沉重，不是所有文明都准备好面对',
      },
      {
        id: 'question_result',
        text: '质疑结果，要求重新计算',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }],
        },
        preview: '对终极答案保持怀疑——这本身就是一种智慧',
      },
    ],
    autoResolve: false,
    probability: 0.1,
    unique: true,
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 90 },
    ],
  },

  // 19. 银河母星回望
  {
    id: 'gemperor_019',
    stage: 'galactic_emperor',
    type: 'positive',
    title: '回望来路',
    description: '在统治整个银河系的漫长岁月中，你偶尔会独自乘坐一艘小型飞船，回到人类文明走过的那些地方。这一次，你回到了地球——那颗在猎户臂边缘围绕普通G型恒星运转的蓝色小行星。它现在是银河级博物馆和自然保护区，但站在家乡的土地上，看着那轮独一无二的月亮，某种遗忘已久的情感涌了上来。',
    descriptionVariants: [
      '这一次你回到了半人马座阿尔法的第一个殖民地——人类在另一颗恒星下建立的第一个家。当年荒芜的行星如今已是繁华的星际都市，但殖民纪念碑上那些最早拓荒者的名字，仍然清晰如昨。你抚摸着碑文，想起了那些与你一同出发却未能走到今天的人。',
      '你独自来到了银心远征的第一个中继站。这座已经退役的空间站如今是银河历史遗产，曾经危机四伏的银心航道如今车水马龙。你站在曾经下达最艰难决策的指挥室里，时光仿佛倒流——那些惊心动魄的日子是如此遥远，又是如此清晰。',
    ],
    choices: [
      {
        id: 'renew_connection',
        text: '停留一段时间，重新感受来时的路',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 7 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 5 }],
        },
        preview: '无论走了多远，回望来路都能让灵魂得到安宁',
      },
      {
        id: 'brief_visit',
        text: '简短留念后返回银心，继续你的使命',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 3 }],
        },
        preview: '一缕乡愁在心中，但银河还需要你',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    repeatable: true,
    cooldown: 5,
  },

  // 20. 永恒的抉择
  {
    id: 'gemperor_020',
    stage: 'galactic_emperor',
    type: 'critical',
    title: '永恒的抉择',
    description: '你已经走到了一切的尽头——不是生命的尽头，而是可能性的尽头。银河在你的统治下繁荣了千年，科技已触及物理定律的边界，哲学已探讨了存在的每一个角落，艺术已穷尽了所有能想象的形式。你面对最后的选择：是继续在已知的框架中精雕细琢，还是敲碎这个框架，迈向完全未知的领域？',
    choices: [
      {
        id: 'eternal_guardian',
        text: '成为银河的永恒守护者，维持已有的一切',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 9 }, { attribute: 'charisma', change: 6 }],
          resourceEffects: [{ resource: 'influence', change: 20 }, { resource: 'civilizationLevel', change: 1 }],
        },
        preview: '有时候最伟大的事不是创造新世界，而是守护已有的美好',
      },
      {
        id: 'break_boundaries',
        text: '打破所有边界——向宇宙之外进发',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 9 }, { attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'civilizationLevel', change: 2 }, { resource: 'techPoints', change: 20 }, { resource: 'spaceEnergy', change: -20 }],
        },
        preview: '宇宙的边界只是下一段旅程的起点',
      },
      {
        id: 'pass_the_torch',
        text: '将权力交给下一代，开始你自己的最后旅程',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'alienAlliances', change: 2 }],
        },
        preview: '最后的智慧是知道何时放手——银河的未来属于新的时代',
      },
    ],
    autoResolve: false,
    probability: 0.08,
    unique: true,
    conditions: [
      { type: 'flag', target: 'galactic_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'civilizationLevel', operator: '>=', value: 5 },
    ],
  },
]
