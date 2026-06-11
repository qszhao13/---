import type { GameEvent } from '../../types/game'

export const galacticExpansionEvents: GameEvent[] = [
  // 1. 第一次外星文明接触 (critical, unique, probability 1.0)
  {
    id: 'gexpand_001',
    stage: 'galactic_expansion',
    type: 'critical',
    title: '第一次接触：来自深空的回应',
    description: '在你的文明触角延伸到第五十个恒星系的那一刻，量子通讯阵列接收到了一组不可能是自然产生的信号——结构化的、有规律的、携带着明确数学模式的电磁脉冲。解码团队在确认三遍后，用颤抖的声音向你报告："长官，这是……智慧生命的信号。我们不再孤独了。"信号源正在银河系猎户臂的另一侧缓缓移动，显然是一支舰队。整个文明都在等待你的决定：人类将以什么姿态面对宇宙中的第一个邻居？',
    choices: [
      {
        id: 'peaceful_contact',
        text: '发送和平信号，邀请对方进行友好交流',
        effects: {
          specialFlag: 'first_contact_peaceful',
          attributeEffects: [{ attribute: 'charisma', change: 7 }, { attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'alienAlliances', change: 1 }, { resource: 'influence', change: 15 }, { resource: 'techPoints', change: 10 }],
        },
        preview: '伸出友谊之手——也许这将开启两个文明共同繁荣的新纪元',
      },
      {
        id: 'cautious_observation',
        text: '保持沉默，隐蔽观察对方的意图与实力',
        effects: {
          specialFlag: 'first_contact_cautious',
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'militaryPower', change: 5 }],
        },
        preview: '在黑暗森林中，沉默也许是最好的盔甲',
      },
      {
        id: 'military_display',
        text: '调动舰队，以武力展示彰显人类文明的力量',
        effects: {
          specialFlag: 'first_contact_military',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'militaryPower', change: 10 }, { resource: 'fleetSize', change: -2 }, { resource: 'influence', change: 5 }],
        },
        requirements: [{ type: 'resource', target: 'fleetSize', operator: '>=', value: 20 }],
        preview: '让宇宙知道，人类不是可以被轻视的文明',
      },
    ],
    autoResolve: false,
    probability: 1.0,
    unique: true,
    conditions: [
      { type: 'resource', target: 'starSystems', operator: '>=', value: 50 },
    ],
  },

  // 2. 外星贸易协定
  {
    id: 'gexpand_002',
    stage: 'galactic_expansion',
    type: 'positive',
    title: '星际贸易协定',
    description: '第一个与你建立联系的外星文明——泽塔灵族，一个以晶体网络为基础的硅基智慧种族——提出了正式的贸易提案。他们拥有人类梦寐以求的反物质合成技术，而你的生物科技是他们文明中完全空白的领域。这是一次双赢的机会，但跨物种贸易的法律、伦理和安全框架尚不存在，一切都需要从零开始。',
    choices: [
      {
        id: 'open_trade',
        text: '签署全面贸易协定，开放技术交换',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'alienAlliances', change: 1 }, { resource: 'techPoints', change: 15 }, { resource: 'minerals', change: 20 }, { resource: 'influence', change: 8 }],
        },
        preview: '打开银河贸易的大门，两个文明携手共进',
      },
      {
        id: 'limited_trade',
        text: '签署有限贸易协定，核心技术不交换',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'minerals', change: 15 }, { resource: 'techPoints', change: 8 }, { resource: 'influence', change: 5 }],
        },
        preview: '谨慎合作，在互利的同时保持技术独立性',
      },
      {
        id: 'reject_trade',
        text: '拒绝贸易，保持文明独立发展',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'militaryPower', change: 5 }, { resource: 'influence', change: -5 }],
        },
        preview: '闭关锁国也许能保护自身，但可能错失银河级的发展机遇',
      },
    ],
    autoResolve: false,
    probability: 0.25,
    unique: true,
    requireEvents: ['gexpand_001'],
    conditions: [
      { type: 'flag', target: 'first_contact_peaceful', operator: '==', value: 'true' },
    ],
  },

  // 3. 星际战争
  {
    id: 'gexpand_003',
    stage: 'galactic_expansion',
    type: 'critical',
    title: '银河之战：第一次星际战争',
    description: '一个自称"虚空猎手"的好战文明向你的边境殖民地发起了突袭。他们的战舰以纯能量态存在，穿透了常规防御矩阵如同利刃切割薄纸。三个外围星系在一个标准银河日内沦陷，数十万殖民者被困在交火区。这不是边境冲突——这是一场关乎文明存亡的全面战争。',
    choices: [
      {
        id: 'total_war',
        text: '全面动员，发起反攻',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'militaryPower', change: 15 }, { resource: 'fleetSize', change: -5 }, { resource: 'population', change: -10 }, { resource: 'minerals', change: -30 }, { resource: 'spaceEnergy', change: -20 }],
          deathRisk: 0.03,
        },
        preview: '战争是残酷的，但退缩意味着文明的灭亡',
      },
      {
        id: 'guerrilla_defense',
        text: '采取游击战略，利用星际纵深消耗敌人',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'militaryPower', change: 8 }, { resource: 'fleetSize', change: -3 }, { resource: 'population', change: -5 }, { resource: 'minerals', change: -15 }],
        },
        preview: '在浩瀚星空中，空间就是最好的武器',
      },
      {
        id: 'seek_alliance',
        text: '紧急联络其他已知文明，组建反侵略联盟',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'alienAlliances', change: 2 }, { resource: 'militaryPower', change: 10 }, { resource: 'fleetSize', change: -2 }, { resource: 'influence', change: 10 }],
        },
        preview: '团结一切可以团结的力量，这是银河联盟的雏形',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    conditions: [
      { type: 'resource', target: 'starSystems', operator: '>=', value: 30 },
    ],
  },

  // 4. 银河旋臂控制权
  {
    id: 'gexpand_004',
    stage: 'galactic_expansion',
    type: 'positive',
    title: '猎户臂的主宰',
    description: '经过数个世纪的扩张，你的文明势力范围已经覆盖了银河系猎户臂的大部分区域。从半人马座到天鹰座，数百个恒星系统在你的旗帜下运转。银河地图上，你的领地已经形成了一道横跨数千光年的光弧。是时候正式宣布对这条旋臂的主权了——但这也意味着与相邻旋臂的文明势力正面碰撞。',
    choices: [
      {
        id: 'declare_sovereignty',
        text: '正式宣布猎户臂主权，建立星际边防体系',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 6 }],
          resourceEffects: [{ resource: 'influence', change: 20 }, { resource: 'militaryPower', change: 10 }, { resource: 'starSystems', change: 5 }, { resource: 'fleetSize', change: -5 }, { resource: 'spaceEnergy', change: -15 }],
        },
        preview: '宣告整条旋臂为人类文明的疆域——银河格局从此改写',
      },
      {
        id: 'shared_governance',
        text: '与邻近文明协商共管方案',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'alienAlliances', change: 2 }, { resource: 'influence', change: 12 }, { resource: 'starSystems', change: 3 }],
        },
        preview: '多元共治也许能避免银河级的冲突',
      },
    ],
    autoResolve: false,
    probability: 0.18,
    unique: true,
    conditions: [
      { type: 'resource', target: 'starSystems', operator: '>=', value: 80 },
    ],
  },

  // 5. 文明联盟建设
  {
    id: 'gexpand_005',
    stage: ['galactic_expansion', 'galactic_core', 'galactic_emperor'],
    type: 'positive',
    title: '银河文明联盟',
    description: '随着接触的外星文明越来越多，建立一个超越物种界限的文明联合体的呼声越来越高。你手中握有一份由七个智慧种族共同起草的《银河文明公约》草案。这可能是银河历史上最重要的外交成就——如果各方都能遵守的话。',
    choices: [
      {
        id: 'lead_alliance',
        text: '主导联盟建设，争取领导地位',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'charisma', change: 4 }],
          resourceEffects: [{ resource: 'alienAlliances', change: 3 }, { resource: 'influence', change: 15 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '银河联盟的领袖——人类文明的最高外交成就',
      },
      {
        id: 'equal_member',
        text: '以平等成员身份加入，不谋求主导权',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'alienAlliances', change: 4 }, { resource: 'influence', change: 8 }, { resource: 'techPoints', change: 10 }],
        },
        preview: '在平等合作中赢得尊重，这比统治更持久',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    conditions: [
      { type: 'resource', target: 'alienAlliances', operator: '>=', value: 3 },
    ],
  },

  // 6. 边境冲突 (repeatable, cooldown 5)
  {
    id: 'gexpand_006',
    stage: ['galactic_expansion', 'galactic_core', 'galactic_emperor'],
    type: 'negative',
    title: '星际边境冲突',
    description: '你的边境巡逻舰队与一支不明来历的武装舰队发生了对峙。对方的战舰配置远超普通海盗，但又没有任何已知文明的识别标记。一场局部冲突一触即发。',
    descriptionVariants: [
      '边境哨站报告：一个新发现的文明正在侵入你声称拥有主权的星系。他们的殖民船已经在一颗你标记为待开发的行星上建立了定居点。外交频道上双方各执一词，巡逻舰队请求交战许可。',
      '两支友好文明的商船在你的边境领空发生了武装冲突，一艘人类护卫舰在试图调停时被误伤。事态正在迅速升级，双方都在向你的边境增兵，而你被夹在了中间。',
      '一支来自银河旋臂深处的游牧文明舰队正在穿越你的领地，他们声称拥有"自由航行权"。但他们的舰船上检测到了违禁的反物质武器系统，你的边境防御指挥官要求对其进行强制检查。',
    ],
    choices: [
      {
        id: 'military_response',
        text: '军事回应，展示武力',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'militaryPower', change: 5 }, { resource: 'fleetSize', change: -1 }, { resource: 'influence', change: -3 }],
        },
        preview: '以战止战，但可能激化矛盾',
      },
      {
        id: 'diplomatic_solution',
        text: '通过外交途径解决',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '谈判桌上的胜利比战场上的更持久',
      },
      {
        id: 'strategic_retreat',
        text: '战略退让，避免正面冲突',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'ambition', change: -3 }],
          resourceEffects: [{ resource: 'starSystems', change: -1 }, { resource: 'influence', change: -5 }],
        },
        preview: '保存实力，等待更好的时机',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 5,
  },

  // 7. 技术交换 (repeatable, cooldown 4)
  {
    id: 'gexpand_007',
    stage: ['galactic_expansion', 'galactic_core'],
    type: 'positive',
    title: '跨文明技术交流',
    description: '一个友好的外星文明提议进行技术交换。他们拥有一项你的科学家梦寐以求的核心技术，作为交换，他们对你的某项专有技术同样垂涎欲滴。技术共享将加速双方的发展，但也可能削弱你的技术优势。',
    descriptionVariants: [
      '泽塔灵族的技术特使带来了他们最新的维度折叠引擎设计图，希望交换你的量子意识网络技术。这两项技术的结合可能催生出超越双方想象的全新科技范式。',
      '一个以生物科技闻名的外星文明——共生体集群——提出用他们的活体飞船培育技术交换你的人工智能核心架构。这是一次跨越碳基与硅基文明鸿沟的合作。',
    ],
    choices: [
      {
        id: 'full_exchange',
        text: '全面技术共享',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'alienAlliances', change: 1 }],
        },
        preview: '知识的交汇将催生超越想象的创新',
      },
      {
        id: 'partial_exchange',
        text: '交换非核心技术',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'influence', change: 3 }],
        },
        preview: '保留底牌的同时也获得了有价值的收获',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 4,
    conditions: [
      { type: 'resource', target: 'alienAlliances', operator: '>=', value: 1 },
    ],
  },

  // 8. 新文明发现 (repeatable, cooldown 5)
  {
    id: 'gexpand_008',
    stage: ['galactic_expansion', 'galactic_core', 'galactic_emperor'],
    type: 'neutral',
    title: '新的智慧火花',
    description: '你的深空探测网络在银河系的偏远角落捕捉到了智慧生命活动的迹象。初步分析表明这是一个尚未进入恒星际航行时代的年轻文明，他们可能还不知道宇宙中存在其他智慧生物。',
    descriptionVariants: [
      '一颗被浓厚大气层包裹的行星上，探测器检测到了有规律的电磁辐射——那是一种原始的无线电信号。这个文明似乎刚刚进入信息时代，对宇宙的认知还停留在用光学望远镜观测恒星的阶段。',
      '在一个双星系统的潮汐锁定行星上，发现了由生物发光网络构成的巨大结构体。这种液态金属基的生命形式用光的脉冲进行交流，他们的"城市"在太空中看起来像缓慢闪烁的珠宝。',
      '银河系外缘的一颗冰质行星地下海洋中，自动探测器发现了极其复杂的声纳信号网络。分析表明这些信号携带的信息复杂度远超地球的鲸鱼歌声——这是一个在冰层下发展出高等智慧的水生文明。',
    ],
    choices: [
      {
        id: 'initiate_contact',
        text: '主动接触，引导其加入银河社区',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }],
          resourceEffects: [{ resource: 'alienAlliances', change: 1 }, { resource: 'influence', change: 8 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '以银河先驱者的身份迎接新成员',
      },
      {
        id: 'observe_only',
        text: '设立保护区，禁止干预其自然发展',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 3 }, { resource: 'techPoints', change: 3 }],
        },
        preview: '尊重每个文明自然进化的权利，如同当初没人干预人类一样',
      },
      {
        id: 'covert_uplift',
        text: '秘密提供技术引导，加速其文明进程',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: -5 }, { resource: 'influence', change: 5 }],
        },
        preview: '扮演暗中的引导者——有争议，但也许能避免他们重蹈前人覆辙',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 5,
  },

  // 9. 银河级瘟疫 (repeatable, cooldown 6)
  {
    id: 'gexpand_009',
    stage: ['galactic_expansion', 'galactic_core', 'galactic_emperor'],
    type: 'negative',
    title: '银河瘟疫',
    description: '一种在跨星际贸易中传播的未知病原体正在多个殖民地蔓延。它似乎能同时感染碳基和硅基生命体——这在医学界前所未闻。数个殖民地已经实施了全面隔离，但病原体的传播速度远超封锁的建立速度。',
    descriptionVariants: [
      '一种被称为"星尘病"的纳米级寄生体正在殖民地之间肆虐。受感染者的身体会逐渐分解为微观粒子，如同真的化为了星尘。最可怕的是，这种寄生体能够通过量子通讯信号传播，连信息都成了传染源。',
      '来自外星贸易品中的一种休眠孢子在人类生态圈中突然苏醒，它以金属为食，正在腐蚀殖民地的基础设施。多艘星际飞船的外壳被蚀穿，紧急降落在最近的行星上，但这也将感染带到了更多世界。',
    ],
    choices: [
      {
        id: 'quarantine_and_research',
        text: '全面隔离，集中力量研发解药',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'population', change: -8 }, { resource: 'techPoints', change: 10 }, { resource: 'spaceEnergy', change: -15 }],
        },
        preview: '付出惨重代价后，科学终将战胜瘟疫',
      },
      {
        id: 'alien_medical_cooperation',
        text: '向外星盟友请求医疗支援',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'population', change: -5 }, { resource: 'alienAlliances', change: 1 }, { resource: 'influence', change: -5 }],
        },
        preview: '在危机中向盟友求助——可能得到救命的帮助，也暴露了脆弱',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    repeatable: true,
    cooldown: 6,
  },

  // 10. 星际叛乱/分裂运动 (repeatable, cooldown 5)
  {
    id: 'gexpand_010',
    stage: ['galactic_expansion', 'galactic_emperor'],
    type: 'negative',
    title: '星际分裂运动',
    description: '你庞大的星际版图中，一组偏远的殖民地星系宣布脱离中央政府，成立"自由星联"。他们控制了该区域的全部军事设施和资源节点，切断了与中央的通讯链路。叛军领袖在银河网络上发表了慷慨激昂的独立宣言，而你的情报显示，还有数个星系在暗中表示同情。',
    descriptionVariants: [
      '一位曾经忠诚的星系总督突然宣布独立，他的理由是中央政府对边疆殖民地的剥削性资源政策已经无法忍受。更糟糕的是，他手中掌握着一支不小的防御舰队，而且得到了至少两个外星文明的暗中支持。',
      '殖民地中的基因改造人群体发动了"新人类革命"，他们声称已经进化为不同于标准人类的新物种，要求建立独立的"进化者联邦"。他们占据了三个核心工业星系，并威胁在谈判破裂时摧毁这些星系的基础设施。',
    ],
    choices: [
      {
        id: 'suppress_rebellion',
        text: '军事镇压，粉碎叛乱',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'militaryPower', change: -8 }, { resource: 'fleetSize', change: -3 }, { resource: 'population', change: -5 }, { resource: 'influence', change: 5 }],
        },
        preview: '铁拳镇压——效率最高，但代价和仇恨也最深',
      },
      {
        id: 'negotiate_terms',
        text: '谈判，在保持统一的前提下让步',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: -5 }, { resource: 'spaceEnergy', change: -8 }],
        },
        preview: '退一步海阔天空，但如何确保不会有第二次独立？',
      },
      {
        id: 'let_them_go',
        text: '允许独立，转为外交关系',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: -5 }],
          resourceEffects: [{ resource: 'starSystems', change: -3 }, { resource: 'population', change: -5 }, { resource: 'influence', change: -8 }],
        },
        preview: '自由比统一更重要——但版图缩小的痛是真实的',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 5,
  },

  // 11. 外交事件 (repeatable, cooldown 3)
  {
    id: 'gexpand_011',
    stage: ['galactic_expansion', 'galactic_core', 'galactic_emperor'],
    type: 'negative',
    title: '星际外交危机',
    description: '一起意外事件引发了严重的外交风波。你的一艘军舰在例行巡逻中误入了一个友好文明的领空，对方的防御系统自动开火，造成人员伤亡。两个文明的关系瞬间降至冰点。',
    descriptionVariants: [
      '你的一名驻外星文明大使在一次官方宴会上因文化误解而严重冒犯了对方的宗教信仰——他不小心碰触了被视为神圣不可侵犯的晶体图腾。对方要求公开道歉并赔偿"精神损失"，数额之大令人咋舌。',
      '一项被泄露的机密文件显示你的情报部门一直在暗中监控一个盟友文明的通讯。盟友在愤怒之下召回了所有外交官，并冻结了全部技术合作项目。多年建立的信任岌岌可危。',
    ],
    choices: [
      {
        id: 'formal_apology',
        text: '正式道歉，积极赔偿',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'minerals', change: -10 }, { resource: 'influence', change: 3 }, { resource: 'alienAlliances', change: 0 }],
        },
        preview: '弯腰道歉需要勇气，但能保住来之不易的关系',
      },
      {
        id: 'stand_firm',
        text: '坚持立场，拒绝示弱',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'alienAlliances', change: -1 }, { resource: 'militaryPower', change: 3 }, { resource: 'influence', change: -5 }],
        },
        preview: '强硬外交维护了尊严，但可能失去一个重要盟友',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 3,
  },

  // 12. 舰队扩张计划 (repeatable, cooldown 4)
  {
    id: 'gexpand_012',
    stage: ['galactic_expansion', 'galactic_core', 'galactic_emperor'],
    type: 'neutral',
    title: '银河舰队扩张计划',
    description: '军事委员会提交了新一轮舰队扩张方案。随着疆域的扩大，现有的舰队规模已不足以同时覆盖所有边境和贸易航线。扩张方案包括建造新型主力舰和部署自动化防御卫星网两个方向。',
    descriptionVariants: [
      '一种全新的战舰设计方案摆在你面前：利用外星技术改良的"织梦级"重型巡洋舰，它可以在亚空间中短距离跳跃，实现战术级别的瞬移攻击。造价惊人，但军事顾问认为这将改变银河战争的规则。',
      '工程团队提出了"恒星堡垒"计划——在战略要地建造以恒星能量为动力的巨型太空要塞。每座要塞的火力足以覆盖整个星系，但建造周期长且资源消耗巨大。',
    ],
    choices: [
      {
        id: 'build_fleet',
        text: '大规模建造新型战舰',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'fleetSize', change: 5 }, { resource: 'militaryPower', change: 8 }, { resource: 'minerals', change: -20 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '更多的战舰意味着更强的力量投射能力',
      },
      {
        id: 'automated_defense',
        text: '优先发展自动化防御系统',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'militaryPower', change: 10 }, { resource: 'techPoints', change: 5 }, { resource: 'minerals', change: -15 }],
        },
        preview: '用科技弥补舰队数量的不足，更经济也更高效',
      },
      {
        id: 'maintain_current',
        text: '维持现有规模，将资源用于民生',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'population', change: 5 }, { resource: 'colonies', change: 1 }],
        },
        preview: '枪炮与黄油的选择——和平时期也许民生更重要',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 4,
  },

  // 13. 外星遗物发现 (repeatable, cooldown 5)
  {
    id: 'gexpand_013',
    stage: ['galactic_expansion', 'galactic_core'],
    type: 'positive',
    title: '银河遗物',
    description: '你的考古舰队在一片已灭亡文明的遗迹星系中发现了一件保存完好的外星神器。初步分析表明它的技术水平远超当前银河中任何已知文明，可能来自一个数十亿年前就已消亡的古老种族。',
    descriptionVariants: [
      '在一颗被废弃的戴森球结构内部，发现了一个仍在运行的数据核心。它已经运转了至少十亿年，内部存储的信息量相当于人类文明全部知识总和的万倍。但解码它的操作系统本身就是一个巨大的挑战。',
      '一艘漂浮在星际空间中的远古飞船被你的巡逻队发现。飞船的外壳材质完全未知，任何已知的分析手段都无法确定其成分。更令人不安的是，飞船内部似乎仍有微弱的能量波动——它还没有完全死去。',
      '一颗看似普通的小行星被发现其实是一个经过精密伪装的人工结构体。它的内部是一个巨大的全息投影室，当你的团队激活它时，一幅覆盖整个银河系的三维星图缓缓展开——上面标注着数百个你从未发现过的文明位置。',
    ],
    choices: [
      {
        id: 'study_artifact',
        text: '投入顶级科研力量进行解析',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 18 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '远古文明的智慧可能让人类跨越数千年的科技积累',
      },
      {
        id: 'share_discovery',
        text: '与盟友共同研究，分享发现',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'alienAlliances', change: 1 }, { resource: 'influence', change: 8 }],
        },
        preview: '合作研究能加速突破，也能巩固银河联盟',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 5,
  },

  // 14. 文明间资源竞争 (repeatable, cooldown 4)
  {
    id: 'gexpand_014',
    stage: ['galactic_expansion', 'galactic_core', 'galactic_emperor'],
    type: 'negative',
    title: '银河资源争夺战',
    description: '一片新发现的资源丰富星域成为了多个文明争夺的焦点。你的采矿舰队到达时，发现另外两个文明的舰船已经在此驻扎。三方舰队遥遥相对，紧张气氛如同拉满的弓弦。',
    descriptionVariants: [
      '一颗罕见的中子星碰撞遗迹产生了大量重元素沉积，其中包含足以建造一支全新舰队的超导材料。消息泄露后，五个文明同时声称对该区域拥有"先发现权"，外交场合上的措辞越来越尖锐。',
      '银河系中一条珍贵的暗物质流被多个文明同时定位。暗物质是下一代推进系统的关键原料，谁控制了它，谁就掌握了银河级的战略优势。争夺已经从口头升级为小规模的太空对峙。',
    ],
    choices: [
      {
        id: 'claim_by_force',
        text: '动用舰队优势强行占领',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'minerals', change: 25 }, { resource: 'fleetSize', change: -2 }, { resource: 'alienAlliances', change: -1 }, { resource: 'influence', change: -5 }],
        },
        preview: '实力为尊——在银河中，拳头大的说了算',
      },
      {
        id: 'negotiate_sharing',
        text: '提出联合开采方案',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'minerals', change: 12 }, { resource: 'influence', change: 5 }, { resource: 'alienAlliances', change: 1 }],
        },
        preview: '共享资源的提案可能化干戈为玉帛',
      },
      {
        id: 'find_alternative',
        text: '放弃此处，寻找替代资源',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }, { resource: 'minerals', change: 5 }],
        },
        preview: '避免冲突的智慧——也许别处有更好的矿藏',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 4,
  },

  // 15. 银河信标网络
  {
    id: 'gexpand_015',
    stage: 'galactic_expansion',
    type: 'positive',
    title: '银河信标计划',
    description: '你的工程师团队提出了一个雄心勃勃的计划：在银河系主要航道的关键节点部署超光速信标网络，实现全银河范围的实时导航与通讯。这将从根本上改变银河文明的互动方式，但工程规模之大需要数个世纪才能完成。',
    choices: [
      {
        id: 'start_beacon',
        text: '启动信标计划，分阶段部署',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'influence', change: 12 }, { resource: 'minerals', change: -25 }, { resource: 'spaceEnergy', change: -20 }],
        },
        preview: '信标网络将成为银河文明的神经系统',
      },
      {
        id: 'private_network',
        text: '建设仅供己方使用的私有网络',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'militaryPower', change: 8 }, { resource: 'techPoints', change: 5 }, { resource: 'minerals', change: -15 }],
        },
        preview: '信息优势就是战略优势——何必与人分享？',
      },
    ],
    autoResolve: false,
    probability: 0.18,
    unique: true,
    conditions: [
      { type: 'resource', target: 'starSystems', operator: '>=', value: 60 },
    ],
  },

  // 16. 银河考古学新发现
  {
    id: 'gexpand_016',
    stage: 'galactic_expansion',
    type: 'positive',
    title: '远古星际航道',
    description: '天体物理学家们发现了一组奇特的引力通道——它们并非自然形成，而是某个远古超级文明改造空间结构后留下的遗产。这些通道连接着银河系的多个关键区域，可以将星际旅行时间缩短90%。只要找到激活它们的方法……',
    choices: [
      {
        id: 'activate_lanes',
        text: '投入资源研究激活方法',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'spaceEnergy', change: -15 }, { resource: 'starSystems', change: 3 }],
        },
        preview: '掌握远古航道，整个银河都在你的舰队航程之内',
      },
      {
        id: 'study_carefully',
        text: '谨慎研究，确保安全再使用',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'starSystems', change: 1 }],
        },
        preview: '远古遗产的安全性未经验证，贸然使用可能造成灾难',
      },
    ],
    autoResolve: false,
    probability: 0.15,
    unique: true,
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 60 },
    ],
  },

  // 17. 银河种族灭绝事件
  {
    id: 'gexpand_017',
    stage: 'galactic_expansion',
    type: 'critical',
    title: '文明的毁灭者',
    description: '你收到了一份令人毛骨悚然的情报：一个你曾接触过的友好文明突然从银河网络中消失了。派遣的侦察舰抵达其母星系后发现——整个星系已被某种未知力量彻底荒废化。行星地表被夷为白地，不留一丝生命迹象。某种可怕的存在正在银河中游荡，而你可能是下一个目标。',
    choices: [
      {
        id: 'mobilize_defense',
        text: '全文明进入最高战备状态',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -10 }],
          resourceEffects: [{ resource: 'militaryPower', change: 15 }, { resource: 'fleetSize', change: 3 }, { resource: 'minerals', change: -20 }, { resource: 'spaceEnergy', change: -15 }],
        },
        preview: '面对未知的恐怖，唯有全力武装才是生存之道',
      },
      {
        id: 'investigate_quietly',
        text: '秘密调查，不引起恐慌',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'fleetSize', change: -1 }],
        },
        preview: '在黑暗中寻找真相——但发现的真相可能更加恐怖',
      },
      {
        id: 'rally_civilizations',
        text: '紧急召集银河文明峰会，共同应对',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }],
          resourceEffects: [{ resource: 'alienAlliances', change: 2 }, { resource: 'influence', change: 10 }, { resource: 'militaryPower', change: 8 }],
        },
        preview: '在存亡面前，银河文明前所未有地团结在一起',
      },
    ],
    autoResolve: false,
    probability: 0.1,
    unique: true,
    conditions: [
      { type: 'resource', target: 'alienAlliances', operator: '>=', value: 2 },
    ],
  },

  // 18. 暗能量研究
  {
    id: 'gexpand_018',
    stage: 'galactic_expansion',
    type: 'positive',
    title: '暗能量的秘密',
    description: '你的前沿物理研究所取得了里程碑式的发现：他们成功捕获并测量了暗能量粒子。这种占据宇宙总能量68%的神秘力量，终于露出了它的真面目。如果能驾驭暗能量，人类将拥有近乎无限的能源。',
    choices: [
      {
        id: 'dark_energy_weapon',
        text: '优先研发暗能量武器系统',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'militaryPower', change: 15 }, { resource: 'techPoints', change: 10 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '暗能量武器将让你的舰队无人能挡',
      },
      {
        id: 'dark_energy_power',
        text: '研发暗能量发电技术',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: 30 }, { resource: 'techPoints', change: 12 }],
        },
        preview: '无限能源——文明发展的终极引擎',
      },
    ],
    autoResolve: false,
    probability: 0.12,
    unique: true,
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 80 },
    ],
  },

  // 19. 银河奥林匹克
  {
    id: 'gexpand_019',
    stage: ['galactic_expansion', 'galactic_emperor'],
    type: 'positive',
    title: '银河奥林匹克大会',
    description: '在多个文明的倡议下，第一届银河奥林匹克大会即将举办——不仅包含各种体育竞技，还涵盖科学展示、艺术交流和哲学辩论。数十个智慧种族将齐聚一堂，用和平的方式展示各自文明的精华。你被邀请作为联合主办方之一。',
    choices: [
      {
        id: 'grand_host',
        text: '盛大举办，展示人类文明的最高成就',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 15 }, { resource: 'alienAlliances', change: 1 }, { resource: 'spaceEnergy', change: -10 }],
        },
        preview: '银河奥林匹克将成为文明交流的永恒丰碑',
      },
      {
        id: 'modest_participation',
        text: '低调参与，重在观察和学习',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }, { resource: 'influence', change: 5 }],
        },
        preview: '在银河舞台上倾听比表演更能增长智慧',
      },
    ],
    autoResolve: false,
    probability: 0.15,
    unique: true,
    conditions: [
      { type: 'resource', target: 'alienAlliances', operator: '>=', value: 3 },
    ],
  },

  // 20. 银河海盗问题
  {
    id: 'gexpand_020',
    stage: 'galactic_expansion',
    type: 'negative',
    title: '星际海盗肆虐',
    description: '随着银河贸易的繁荣，一个有组织的星际海盗联盟应运而生。他们袭击贸易舰队、绑架殖民地官员，甚至敢于挑战小型军事据点。最近的一次袭击中，他们劫持了一艘满载稀有矿物的超级运输舰，损失巨大。',
    descriptionVariants: [
      '一个自称"星尘海盗王"的组织在三条主要贸易航线上同时发动了袭击，十二艘货运舰被劫持。他们使用的战术越来越精密，情报部门怀疑有内部人员在向海盗泄露航线信息。',
      '星际海盗升级了他们的装备——从一个被摧毁的文明遗迹中回收的能量武器让他们的小型快艇拥有了比拟驱逐舰的火力。一艘护卫舰在遭遇战中被击沉，贸易商人们开始拒绝在没有军事护航的情况下出发。',
    ],
    choices: [
      {
        id: 'anti_pirate_fleet',
        text: '组建专门的反海盗舰队',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'fleetSize', change: 2 }, { resource: 'militaryPower', change: 5 }, { resource: 'minerals', change: -15 }],
        },
        preview: '专业打击星际犯罪，还贸易航道以安宁',
      },
      {
        id: 'bounty_system',
        text: '设立赏金系统，鼓励各方追捕海盗',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'minerals', change: -8 }, { resource: 'influence', change: 5 }, { resource: 'militaryPower', change: 3 }],
        },
        preview: '用经济手段解决安全问题——让贪婪对付贪婪',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 5,
  },

  // 21. 亚空间航行突破
  {
    id: 'gexpand_021',
    stage: 'galactic_expansion',
    type: 'positive',
    title: '亚空间航行突破',
    description: '你的科学家们在研究外星遗物的过程中，意外发现了进入亚空间维度的方法。在亚空间中，光速不再是限制——物体可以在极短时间内穿越巨大的实空间距离。这项技术将彻底改变银河地缘政治格局。',
    choices: [
      {
        id: 'military_first',
        text: '优先为军事舰队装备亚空间引擎',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'militaryPower', change: 15 }, { resource: 'techPoints', change: 8 }, { resource: 'minerals', change: -20 }],
        },
        preview: '闪电般的舰队将让任何对手都来不及反应',
      },
      {
        id: 'civilian_access',
        text: '向全文明开放亚空间航行技术',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'influence', change: 10 }, { resource: 'starSystems', change: 2 }, { resource: 'minerals', change: -15 }],
        },
        preview: '整个文明将进入全新的发展纪元',
      },
    ],
    autoResolve: false,
    probability: 0.12,
    unique: true,
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 70 },
    ],
  },

  // 22. 银河史诗编纂
  {
    id: 'gexpand_022',
    stage: 'galactic_expansion',
    type: 'neutral',
    title: '银河史诗',
    description: '来自多个文明的历史学家和诗人联合提议，编纂一部跨越所有已知智慧种族历史的《银河史诗》。这部作品将以每个文明的语言和艺术形式呈现，成为银河文明的共同文化遗产。他们请求你的支持和赞助。',
    choices: [
      {
        id: 'sponsor_epic',
        text: '全力资助，确保人类篇章占据主要篇幅',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'ambition', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '历史由胜利者书写——确保人类在银河史诗中的中心地位',
      },
      {
        id: 'equal_contribution',
        text: '平等贡献，尊重每个文明的声音',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'alienAlliances', change: 1 }, { resource: 'influence', change: 5 }],
        },
        preview: '真正的伟大不需要夸大——让每个文明的故事自行发光',
      },
    ],
    autoResolve: false,
    probability: 0.15,
    unique: true,
  },

  // 23. 银河难民潮
  {
    id: 'gexpand_023',
    stage: 'galactic_expansion',
    type: 'negative',
    title: '银河难民危机',
    description: '一场恒星级灾难摧毁了一个邻近文明的母星系，数以亿计的外星难民正在向你的领地涌来。他们的难民船队绵延数光年，能量即将耗尽，生命维持系统处于崩溃边缘。你的殖民地正在就是否接收难民展开激烈争论。',
    choices: [
      {
        id: 'open_borders',
        text: '敞开大门，全力救助难民',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 7 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'population', change: 8 }, { resource: 'alienAlliances', change: 2 }, { resource: 'minerals', change: -15 }, { resource: 'spaceEnergy', change: -10 }, { resource: 'influence', change: 10 }],
        },
        preview: '在灾难面前展现人类的仁慈——银河将记住这一刻',
      },
      {
        id: 'limited_acceptance',
        text: '有限接收，优先接纳有技能的个体',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'population', change: 3 }, { resource: 'techPoints', change: 5 }, { resource: 'minerals', change: -5 }],
        },
        preview: '理性与人道的折中——帮助一部分，但不压垮自己',
      },
      {
        id: 'close_borders',
        text: '关闭边界，将资源留给自己的人民',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'ambition', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: -10 }, { resource: 'alienAlliances', change: -1 }],
        },
        preview: '自扫门前雪——务实但无情，名声会受到损害',
      },
    ],
    autoResolve: false,
    probability: 0.12,
    unique: true,
  },

  // 24. 虫洞发现
  {
    id: 'gexpand_024',
    stage: 'galactic_expansion',
    type: 'positive',
    title: '天然虫洞',
    description: '一艘探索舰在银河系边缘发现了一个稳定的天然虫洞。它连接着银河系的两个相距极远的区域，通过它只需数小时就能横跨数万光年。这是银河地理中的一个战略级发现。',
    choices: [
      {
        id: 'control_wormhole',
        text: '独占虫洞，建立军事要塞',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 6 }],
          resourceEffects: [{ resource: 'starSystems', change: 5 }, { resource: 'militaryPower', change: 10 }, { resource: 'minerals', change: -15 }, { resource: 'influence', change: -5 }],
        },
        preview: '控制虫洞就是控制银河的咽喉要道',
      },
      {
        id: 'open_wormhole',
        text: '将虫洞宣布为银河公共通道',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }],
          resourceEffects: [{ resource: 'influence', change: 15 }, { resource: 'alienAlliances', change: 2 }, { resource: 'starSystems', change: 2 }],
        },
        preview: '将战略要地化为和平纽带——赢得银河级的声望',
      },
    ],
    autoResolve: false,
    probability: 0.1,
    unique: true,
  },

  // 25. 银河意识觉醒
  {
    id: 'gexpand_025',
    stage: 'galactic_expansion',
    type: 'neutral',
    title: '银河意识的涟漪',
    description: '遍布银河的多个文明几乎同时报告了同一个异常现象：大量个体在同一时刻感受到了一种无法言喻的"联结感"，仿佛整个银河在某个深层被一条看不见的纽带连接。科学家无法解释，但神秘主义者欢呼雀跃——他们说这是"银河意识觉醒"的第一缕曙光。',
    choices: [
      {
        id: 'scientific_study',
        text: '组织跨文明科研团队进行研究',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'alienAlliances', change: 1 }],
        },
        preview: '如果银河意识是真实的，理解它可能改变文明的未来',
      },
      {
        id: 'dismiss_phenomenon',
        text: '归因于集体心理暗示，不做大规模响应',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: -3 }],
        },
        preview: '理性思维要求证据——目前还看不到任何可验证的事实',
      },
    ],
    autoResolve: false,
    probability: 0.1,
    unique: true,
  },
]
