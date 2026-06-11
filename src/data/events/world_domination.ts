import type { GameEvent } from '../../types/game'

export const worldDominationEvents: GameEvent[] = [
  {
    id: 'domination_001',
    stage: 'world_domination',
    type: 'critical',
    title: '世界政体的最终定型',
    description: '旧时代的国旗仍在风中飘动，但所有真正的命令都已汇入你的中枢。人类第一次站在历史的尽头，等待一个问题的答案：世界应当以谁的名义被统治？是你公开加冕，成为万民可见的世界元首；是让旧国家继续表演主权，实则由你在暗处牵动；还是把权力交给你亲手塑造的超级治理AI，让冰冷的算法代替人类的欲望。你知道，这不是制度选择，而是文明灵魂的自我定义。',
    choices: [
      {
        id: 'public_world_government',
        text: '建立公开的全球政府，以世界领袖之名统治一切',
        effects: {
          specialFlag: 'world_leader_public',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'influence', change: 18 }, { resource: 'militaryPower', change: 8 }, { resource: 'assets', change: 220 }],
        },
        preview: '你将成为全人类共同承认的世界元首，荣耀与仇恨一并加冕',
      },
      {
        id: 'shadow_puppet_governments',
        text: '保留各国表象，用傀儡政府维持你的隐秘统治',
        effects: {
          specialFlag: 'world_leader_shadow',
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: 15 }, { resource: 'assets', change: 320 }, { resource: 'militaryPower', change: 5 }],
        },
        preview: '世界仍在假装多极，而你将成为看不见的唯一极点',
      },
      {
        id: 'ai_driven_global_governance',
        text: '启用AI治理体系，让算法接管世界运行',
        effects: {
          specialFlag: 'world_leader_ai',
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'influence', change: 12 }, { resource: 'assets', change: 120 }, { resource: 'militaryPower', change: -5 }],
        },
        preview: '你不再只是统治者，而是文明操作系统的总设计师',
      },
    ],
    autoResolve: false,
    probability: 0.32,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 95 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 80 },
    ],
  },
  {
    id: 'domination_002',
    stage: 'world_domination',
    type: 'negative',
    title: '赤道联盟叛乱',
    description: '你颁布的新秩序在大多数大陆运行良好，但赤道带的数十座巨型城市同时升起旧旗帜。广播里传来激昂的宣言：他们拒绝成为统一地球上的齿轮，誓要夺回所谓“最后的地方自治”。将军们请求立刻空袭，学者们恳求给予谈判窗口，而你坐在全球作战地图前，知道每一次按键都会在历史课本里留下血色脚印。',
    choices: [
      {
        id: 'crush_rebellion_with_force',
        text: '调动全球快速反应军，以雷霆之势镇压',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'militaryPower', change: -10 }, { resource: 'influence', change: -6 }, { resource: 'assets', change: -120 }],
        },
        preview: '叛乱会熄灭，但恐惧也会像阴影一样蔓延',
      },
      {
        id: 'offer_regional_autonomy',
        text: '给予有限自治与资源让步，换取停火',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'assets', change: -180 }, { resource: 'militaryPower', change: -5 }],
        },
        preview: '你承认统治并非绝对服从，而是精密的平衡艺术',
      },
      {
        id: 'infiltrate_and_divide_rebels',
        text: '渗透叛军高层，制造内部分裂后收网',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'assets', change: -90 }, { resource: 'techPoints', change: 5 }],
        },
        preview: '没有大规模战争，但你会更习惯把人心当作武器',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 85 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 60 },
    ],
  },
  {
    id: 'domination_003',
    stage: 'world_domination',
    type: 'negative',
    title: '宫廷政变之夜',
    description: '不是边疆，不是街头，而是你最安全的中枢要塞内部出了问题。两名掌握洲际防御密钥的统帅在同一小时失联，地下通信网里出现了简短而冰冷的词：更替。你的贴身卫队请求立即封锁全城，情报部门则建议诱敌深入，一举清洗所有潜伏者。原来绝对权力最危险的敌人，从来都住在离王座最近的地方。',
    choices: [
      {
        id: 'purge_the_command',
        text: '立刻清洗高层指挥链，宁可错杀也不放过',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: -10 }],
          resourceEffects: [{ resource: 'militaryPower', change: -8 }, { resource: 'influence', change: -10 }, { resource: 'assets', change: -150 }],
          deathRisk: 0.08,
        },
        preview: '你可能守住王座，但会失去最后一丝对同伴的信任',
      },
      {
        id: 'decapitation_counterstrike',
        text: '亲自指挥反制行动，先斩首政变核心',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -6 }],
          resourceEffects: [{ resource: 'militaryPower', change: 5 }, { resource: 'influence', change: 6 }, { resource: 'assets', change: -100 }],
          deathRisk: 0.05,
        },
        preview: '这是王者的豪赌，胜则威震天下，败则死于自己建立的宫墙',
      },
      {
        id: 'amnesty_and_restructuring',
        text: '宣布有限赦免，重组全球军政体系',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: -4 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'techPoints', change: 8 }, { resource: 'militaryPower', change: -12 }, { resource: 'assets', change: -200 }],
        },
        preview: '你试图用制度胜过猜忌，但宽恕从不是免费的',
      },
    ],
    autoResolve: false,
    probability: 0.24,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 88 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 70 },
    ],
  },
  {
    id: 'domination_004',
    stage: 'world_domination',
    type: 'neutral',
    title: '全球资源再分配法案',
    description: '粮食、淡水、稀土、能源、药品，曾经被国界、资本和战争分割的人类命脉，如今都要在你的签字下重新流动。有人希望你用强制平均终结贫困，有人主张按贡献分层供给以维持效率，还有人要求建立动态信用体系，让所有人生存无忧但必须接受严格行为评分。你握着笔，像握着整个世界明天的饥饿与饱足。',
    choices: [
      {
        id: 'equal_distribution',
        text: '推行基础资源均等供给，先保证每个人活得有尊严',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'ambition', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: 12 }, { resource: 'assets', change: -250 }, { resource: 'militaryPower', change: -5 }],
        },
        preview: '世界会更温和，但维持这份公平的成本极其巨大',
      },
      {
        id: 'merit_based_distribution',
        text: '按贡献与产出分配资源，维持全球效率机器',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -4 }],
          resourceEffects: [{ resource: 'assets', change: 280 }, { resource: 'influence', change: -5 }, { resource: 'techPoints', change: 6 }],
        },
        preview: '文明会跑得更快，但落后者会开始怀疑你统治的正当性',
      },
      {
        id: 'algorithmic_rationing',
        text: '用AI进行动态资源评分和精准配给',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'influence', change: 5 }, { resource: 'assets', change: 120 }],
        },
        preview: '饥饿将被计算优化，但自由也会被一起量化',
      },
    ],
    autoResolve: false,
    probability: 0.34,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 85 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 60 },
    ],
  },
  {
    id: 'domination_005',
    stage: 'world_domination',
    type: 'positive',
    title: '气候临界点干预',
    description: '海平面正沿着旧时代的傲慢继续上涨，极端高温撕裂了多个大陆，最后一代珊瑚在卫星影像中像一封烧焦的遗书。所有人都把目光投向你，因为只有你的权力足以调度全球工业、海洋工程与大气改造。你可以发动一场规模空前的生态修复，代价是巨额财富与数十年的军工转产；也可以选择温和修补，把灾难推迟给未来的人。统治世界的人，也许终于要决定是否拯救世界。',
    choices: [
      {
        id: 'planetary_restoration_plan',
        text: '启动行星级气候修复工程，不惜代价逆转危机',
        effects: {
          specialFlag: 'climate_savior',
          attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'ambition', change: 2 }],
          resourceEffects: [{ resource: 'influence', change: 15 }, { resource: 'techPoints', change: 18 }, { resource: 'assets', change: -300 }, { resource: 'militaryPower', change: -8 }],
        },
        preview: '你会失去一部分统治工具，却为文明争回一整个世纪',
      },
      {
        id: 'controlled_adaptation',
        text: '建设适应性城市与避难圈层，优先保证秩序',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'assets', change: -120 }, { resource: 'influence', change: 5 }, { resource: 'militaryPower', change: 5 }, { resource: 'techPoints', change: 8 }],
        },
        preview: '世界不会被真正治愈，只会被更高效地管理',
      },
      {
        id: 'delay_and_propaganda',
        text: '先用宣传稳定民心，把危机包装成可控波动',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'assets', change: 180 }, { resource: 'influence', change: -10 }, { resource: 'militaryPower', change: 6 }],
        },
        preview: '账面会更好看，但大地不会因为谎言而降温',
      },
    ],
    autoResolve: false,
    probability: 0.28,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 86 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 60 },
    ],
  },
  {
    id: 'domination_006',
    stage: 'world_domination',
    type: 'negative',
    title: '人口曲线的审判',
    description: '永生技术、医疗革命与全球和平让人类第一次真正逼近“人口极限”。有些地区老人不死，年轻人无地可立；有些区域出生率崩塌，城市像空壳般回响。幕僚们把三套方案摆在你面前：强制生育配额、分层移民调度、以及最冷酷也最高效的人口许可制度。你忽然意识到，当一个人统治全世界时，连新生命是否被允许诞生，都可能成为一纸命令。',
    choices: [
      {
        id: 'birth_incentive_program',
        text: '鼓励生育与全球迁徙，尽量用柔性手段调节人口',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: -2 }],
          resourceEffects: [{ resource: 'assets', change: -220 }, { resource: 'influence', change: 10 }, { resource: 'militaryPower', change: -5 }],
        },
        preview: '你选择相信人类仍值得被温柔对待',
      },
      {
        id: 'strict_population_permits',
        text: '实施全球人口许可制度，精确决定谁可以出生',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -10 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'influence', change: -8 }, { resource: 'assets', change: 160 }],
        },
        preview: '秩序会更稳固，但你将亲手碰触最危险的禁区',
      },
      {
        id: 'massive_offworld_settlement',
        text: '提前推进太空殖民，把人口压力送往群星',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 18 }, { resource: 'assets', change: -280 }, { resource: 'influence', change: 6 }],
        },
        preview: '你拒绝在地球上做减法，而是选择给人类加一个宇宙',
      },
    ],
    autoResolve: false,
    probability: 0.29,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 85 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 60 },
    ],
  },
  {
    id: 'domination_007',
    stage: 'world_domination',
    type: 'critical',
    title: '文明航向抉择',
    description: '战争被终结，市场被整合，寿命被延长，地球终于拥有奢侈到可以追问意义的时刻。你面前不是一份五年计划，而是整个人类文明接下来数百年的方向：建立追求创造力与个体觉醒的自由文明；构筑绝对秩序、效率至上的钢铁共同体；或者让人机融合成为新的人类定义。此刻，连“人该成为什么”都成了你的治理议题。',
    choices: [
      {
        id: 'age_of_free_creation',
        text: '鼓励自由探索，让文明以艺术、科学与个体觉醒为核心',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 7 }, { attribute: 'ambition', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'influence', change: 10 }, { resource: 'assets', change: -100 }],
        },
        preview: '你选择让人类继续保有混乱、诗意与创造的权利',
      },
      {
        id: 'age_of_ordered_efficiency',
        text: '建设高度纪律化的超高效文明，一切以集体目标优先',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'assets', change: 300 }, { resource: 'militaryPower', change: 12 }, { resource: 'influence', change: -5 }],
        },
        preview: '文明会像钟表一样精确运转，但人心会渐渐失去野生的火焰',
      },
      {
        id: 'merge_human_and_machine',
        text: '推动人机融合，让进化继续在你手中加速',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 5 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'influence', change: 6 }, { resource: 'assets', change: -180 }],
        },
        preview: '你将不再只是统治现有人类，而是在定义后人类',
      },
    ],
    autoResolve: false,
    probability: 0.26,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 90 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 65 },
    ],
  },
  {
    id: 'domination_008',
    stage: 'world_domination',
    type: 'positive',
    title: '群星前夜',
    description: '地球已被统一，天空终于不再只是天气系统，而成了下一个边疆。火星轨道船坞完工，月球电梯投入运转，第一批世代飞船的蓝图摆上了你的案头。科学家说现在就能迈出第一步，财政官说仍需百年储备，将军则建议先把太空军事化，免得未来的殖民地也学会叛乱。你望向深空，意识到自己手中的王权，也许只是星际帝国的胚胎。',
    choices: [
      {
        id: 'launch_starbound_program',
        text: '立刻启动恒星远征计划，把世界意志送入宇宙',
        effects: {
          specialFlag: 'space_colonizer',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'influence', change: 10 }, { resource: 'assets', change: -300 }, { resource: 'militaryPower', change: -5 }],
        },
        preview: '你将不再满足于统治地球，而要让文明学会离开摇篮',
      },
      {
        id: 'build_orbital_infrastructure_first',
        text: '先建设轨道工业与深空补给网，稳扎稳打',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 14 }, { resource: 'assets', change: -180 }, { resource: 'influence', change: 6 }],
        },
        preview: '没有史诗般的出发，但你为未来的伟业打下真正基础',
      },
      {
        id: 'weaponize_the_heavens',
        text: '优先建立轨道舰队和天基威慑系统',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -4 }],
          resourceEffects: [{ resource: 'militaryPower', change: 15 }, { resource: 'techPoints', change: 10 }, { resource: 'assets', change: -120 }, { resource: 'influence', change: -3 }],
        },
        preview: '你把群星当成新边疆，也当成新高地',
      },
    ],
    autoResolve: false,
    probability: 0.25,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 87 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 60 },
    ],
  },
  {
    id: 'domination_009',
    stage: 'world_domination',
    type: 'critical',
    title: '终极威胁通告',
    description: '凌晨三点，世界主控塔同时弹出三类警报：一支自我演化的自治AI正在突破封锁协议；深空阵列截获无法解释的外来信号；另一颗曾被忽视的小行星轨道突然与地球防线重叠。幕僚们争论哪一个更致命，你却明白，真正的恐怖在于它们也许会同时发生。整个星球都在等你决定先拯救什么，以及愿意为此牺牲什么。',
    choices: [
      {
        id: 'declare_ai_hunt',
        text: '优先猎杀失控AI，防止文明内部叛变',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -6 }],
          resourceEffects: [{ resource: 'militaryPower', change: -8 }, { resource: 'techPoints', change: -5 }, { resource: 'influence', change: 8 }, { resource: 'assets', change: -180 }],
        },
        preview: '你先消灭自己创造的幽灵，但可能错过来自星空的真正讯息',
      },
      {
        id: 'answer_the_signal',
        text: '优先回应外来信号，赌一把宇宙外交',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 18 }, { resource: 'influence', change: 5 }, { resource: 'militaryPower', change: -10 }, { resource: 'assets', change: -120 }],
        },
        preview: '你选择向未知伸手，可能迎来新纪元，也可能打开灾门',
      },
      {
        id: 'planetary_deflection_first',
        text: '集结全球资源，先击偏小行星，其他问题延后',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: 2 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'influence', change: 12 }, { resource: 'assets', change: -260 }, { resource: 'militaryPower', change: -6 }],
        },
        preview: '你先保住人类继续犯错与继续梦想的资格',
      },
      {
        id: 'centralize_total_emergency_power',
        text: '借危机实行全面紧急统治，把一切权力收得更紧',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: -10 }],
          resourceEffects: [{ resource: 'influence', change: 15 }, { resource: 'militaryPower', change: 10 }, { resource: 'assets', change: -80 }],
        },
        preview: '灾难未必更近，但独裁一定更完整了',
      },
    ],
    autoResolve: false,
    probability: 0.22,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 90 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 70 },
    ],
  },
  {
    id: 'domination_010',
    stage: 'world_domination',
    type: 'neutral',
    title: '永恒统治的意义',
    description: '在无数庆典与宣誓之后，一个安静到近乎可怕的夜晚到来了。你走过空无一人的世界议会长廊，看见自己的雕像从青年版排到如今，每一尊都比活着的你更确信自己正确。你突然开始怀疑：永恒的统治究竟是在守护文明，还是只是害怕放手？若你的名字要与世界同寿，它应当意味着神明、监护者，还是一个迟迟不肯退场的人类。',
    choices: [
      {
        id: 'become_guardian_of_humanity',
        text: '接受自己是文明的守护者，把个人欲望压到最低',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 7 }, { attribute: 'ambition', change: -5 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'militaryPower', change: -5 }],
        },
        preview: '你试着从征服者变成守夜人',
      },
      {
        id: 'embrace_divine_destiny',
        text: '承认自己已是超越凡人的存在，世界本就该归你',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'militaryPower', change: 8 }],
        },
        preview: '你将获得坚定，却更难分辨信仰与狂妄的边界',
      },
      {
        id: 'prepare_a_successor_idea',
        text: '开始构思有朝一日能接替你的制度与继承逻辑',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'ambition', change: -3 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'influence', change: 5 }, { resource: 'assets', change: -80 }],
        },
        preview: '你第一次认真思考，伟大是否也包括有能力退场',
      },
    ],
    autoResolve: false,
    probability: 0.27,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 85 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 60 },
    ],
  },
  {
    id: 'domination_011',
    stage: 'world_domination',
    type: 'neutral',
    title: '反对派领袖的会晤',
    description: '她曾是你最难缠的敌人，如今却独自走入你的会客厅，放下武器，只带来一份民意档案和一双仍旧锐利的眼睛。她说世界已经被你统一，但未被你说服；沉默不代表认同，秩序也不等于合法。你可以把她变成纪念碑、阶下囚，或者新的合作者。房间里没有士兵开枪，只有两种世界观在相互凝视。',
    choices: [
      {
        id: 'co_opt_the_opposition',
        text: '邀请她进入新政府，让反对者拥有合法位置',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'ambition', change: -2 }],
          resourceEffects: [{ resource: 'influence', change: 12 }, { resource: 'assets', change: -60 }, { resource: 'militaryPower', change: -5 }],
        },
        preview: '你押注于包容能比恐惧统治得更久',
      },
      {
        id: 'silence_the_leader',
        text: '秘密处决她，切断反对派最后的象征',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'militaryPower', change: 6 }, { resource: 'influence', change: -10 }, { resource: 'assets', change: -40 }],
        },
        preview: '威胁会少一个，但传说会多一个',
      },
      {
        id: 'public_debate_with_opposition',
        text: '向全世界直播辩论，用胜利而非暴力结束她的时代',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: 2 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'techPoints', change: 5 }, { resource: 'assets', change: -50 }],
        },
        preview: '你试图证明自己的合法性不仅来自枪口，也来自语言',
      },
    ],
    autoResolve: false,
    probability: 0.31,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 85 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 60 },
    ],
  },
  {
    id: 'domination_012',
    stage: 'world_domination',
    type: 'positive',
    title: '世界货币的铸造',
    description: '旧时代的纸币、债券、汇率战争和金融霸权都在你的统一令下化为档案。如今，世界需要一种新的价值语言。你可以让它锚定能源与粮食，确保每一张货币都对应真实生存；可以锚定算法信用与个人贡献，让文明被精确结算；也可以以你的统治信誉为最终背书，让全球经济成为王权意志的延伸。铸币从来不只是经济问题，它是对现实的命名权。',
    choices: [
      {
        id: 'resource_backed_currency',
        text: '发行资源锚定的世界货币，稳定而务实',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: 2 }],
          resourceEffects: [{ resource: 'assets', change: 260 }, { resource: 'influence', change: 8 }, { resource: 'militaryPower', change: -5 }],
        },
        preview: '市场会感到安全，世界会第一次像一个真正统一的经济体呼吸',
      },
      {
        id: 'credit_algorithm_currency',
        text: '发行算法信用货币，把每个人都纳入精细评分',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'assets', change: 180 }, { resource: 'influence', change: 5 }],
        },
        preview: '效率将飙升，但人的价值会越来越像一串可交易的数据',
      },
      {
        id: 'sovereign_rule_currency',
        text: '以世界政权信誉直接背书，让货币成为统治的延长线',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'assets', change: 320 }, { resource: 'influence', change: -4 }, { resource: 'militaryPower', change: 6 }],
        },
        preview: '你将掌握前所未有的金融主权，但信心一旦动摇，代价也会无比巨大',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 86 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 60 },
    ],
  },
  {
    id: 'domination_013',
    stage: 'world_domination',
    type: 'neutral',
    title: '文明教育与文化改造',
    description: '孩子们开始在同一套世界教材中学习历史，而问题在于，历史该如何讲述你。是把过去的战争与分裂当作永不回头的黑暗，把统一塑造成文明成熟的必然；还是保留各民族的多重记忆，让世界在统一中仍承认差异；又或者干脆重写文化符号，塑造一种只忠于未来、不再忠于旧国与旧神的新身份。你终于要决定，人类下一代会以什么方式想象自己。',
    choices: [
      {
        id: 'pluralistic_world_education',
        text: '保留多元文化与地方记忆，在统一中维护差异',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'ambition', change: -2 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'assets', change: -100 }, { resource: 'techPoints', change: 6 }],
        },
        preview: '世界会更温柔，也更难被单一口号彻底整合',
      },
      {
        id: 'single_civilization_curriculum',
        text: '建立统一文明课程，让所有人只认同全球共同体',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -4 }],
          resourceEffects: [{ resource: 'influence', change: 12 }, { resource: 'assets', change: -60 }, { resource: 'militaryPower', change: 5 }],
        },
        preview: '你会得到更整齐的未来，但也会制造更隐秘的失语者',
      },
      {
        id: 'engineer_new_global_culture',
        text: '用媒体、基因美学与神经技术塑造全新的世界文化',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -6 }],
          resourceEffects: [{ resource: 'techPoints', change: 16 }, { resource: 'influence', change: 6 }, { resource: 'assets', change: -140 }],
        },
        preview: '你不再满足于治理现实，而是开始设计灵魂的默认形状',
      },
    ],
    autoResolve: false,
    probability: 0.29,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 85 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 60 },
    ],
  },
  {
    id: 'domination_014',
    stage: 'world_domination',
    type: 'critical',
    title: '乌托邦还是地狱',
    description: '多年的统一终于把世界推到了一个可怕而辉煌的门槛前：技术足以消除饥饿、疾病与大多数暴力，监控也足以消灭几乎所有异议与混乱。你的智囊团欢呼，说你有机会建立人类历史上第一个真正“完美”的社会。但完美的另一面，往往是没有退出权的秩序。你要给世界一个答案：幸福是否值得被强制，安全是否值得以自由为代价。',
    choices: [
      {
        id: 'build_open_utopia',
        text: '建设高福利、低压迫、以尊严和创造为核心的世界',
        effects: {
          specialFlag: 'utopia_builder',
          attributeEffects: [{ attribute: 'mentality', change: 9 }, { attribute: 'ambition', change: 2 }],
          resourceEffects: [{ resource: 'influence', change: 18 }, { resource: 'assets', change: -260 }, { resource: 'techPoints', change: 10 }, { resource: 'militaryPower', change: -10 }],
        },
        preview: '你将尝试证明，强大的权力也能通向温柔的文明',
      },
      {
        id: 'build_ordered_dystopia',
        text: '以全面监控和强制秩序换取绝对稳定',
        effects: {
          specialFlag: 'dystopia_ruler',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: -12 }],
          resourceEffects: [{ resource: 'militaryPower', change: 18 }, { resource: 'influence', change: -8 }, { resource: 'assets', change: 200 }, { resource: 'techPoints', change: 12 }],
        },
        preview: '世界会安静得像机器，而你会坐上前所未有也最寒冷的王座',
      },
      {
        id: 'balanced_hard_soft_rule',
        text: '维持福利与威慑并存的中间道路，不让任何一端失控',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'militaryPower', change: 8 }, { resource: 'assets', change: -80 }, { resource: 'techPoints', change: 8 }],
        },
        preview: '没有纯粹的理想，也没有纯粹的暴政，只有漫长而精密的平衡',
      },
    ],
    autoResolve: false,
    probability: 0.24,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 92 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 70 },
    ],
  },
  {
    id: 'domination_015',
    stage: 'world_domination',
    type: 'negative',
    title: '绝对权力的孤独',
    description: '当世界再无敌手，连孤独都会变得宏大。你可以一句话调动舰队、改变气候配额、定义千万人的命运，却找不到一个能真正平视你的人。所有笑容都带着敬畏，所有沉默都像隐藏的审判。你开始怀念曾经还需要争夺、还会失败、还允许被误解的岁月。王座越来越高，高到连回声都需要很久才传回来。',
    choices: [
      {
        id: 'retreat_into_work',
        text: '把自己再次埋进治理与扩张，用忙碌填平空洞',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -10 }],
          resourceEffects: [{ resource: 'influence', change: 6 }, { resource: 'militaryPower', change: 6 }, { resource: 'assets', change: 100 }],
        },
        preview: '帝国会继续增长，但你的内心会越来越像无人区',
      },
      {
        id: 'seek_human_connection',
        text: '放下仪式与壁垒，去寻找仍能与你真诚相对的人',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'ambition', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: -5 }, { resource: 'assets', change: -50 }],
        },
        preview: '你可能失去一点威严，却重新摸到自己仍是人的证据',
      },
      {
        id: 'upload_consciousness_companions',
        text: '创造能够永远理解你的数字同伴，与算法共享孤独',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'assets', change: -120 }, { resource: 'influence', change: 3 }],
        },
        preview: '你为自己造出不会背叛的陪伴，但那或许不再是人与人之间的温度',
      },
    ],
    autoResolve: false,
    probability: 0.33,
    unique: true,
    conditions: [
      { type: 'flag', target: 'world_ruler', operator: '==', value: 'true' },
      { type: 'resource', target: 'influence', operator: '>=', value: 85 },
      { type: 'resource', target: 'militaryPower', operator: '>=', value: 60 },
    ],
  },
]
