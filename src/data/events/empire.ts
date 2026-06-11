import type { GameEvent } from '../../types/game'

export const empireEvents: GameEvent[] = [
  {
    id: 'empire_001',
    stage: 'empire',
    type: 'critical',
    title: '敲响资本市场的钟声',
    description: '你的商业帝国终于走到了万众瞩目的门槛。投行、律所、审计机构连夜驻场，媒体在楼下排成长枪短炮的阵列。纳斯达克、A股、港股，三条道路通向同一个目标：把你的名字刻进资本史册。敲钟那一刻，世界将不再只把你视作创业者，而是一个时代的缔造者。',
    choices: [
      {
        id: 'empire_001_nasdaq',
        text: '赴纳斯达克上市，拥抱全球资本',
        effects: {
          specialFlag: 'listed_nasdaq',
          resourceEffects: [
            { resource: 'assets', change: 90 },
            { resource: 'equity', change: -10 },
            { resource: 'influence', change: 18 },
            { resource: 'connections', change: 12 },
          ],
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'charisma', change: 3 },
          ],
        },
        preview: '全球声望暴涨，但股权被进一步稀释',
      },
      {
        id: 'empire_001_a_share',
        text: '回归A股上市，绑定本土国运',
        effects: {
          specialFlag: 'listed_a_share',
          resourceEffects: [
            { resource: 'assets', change: 80 },
            { resource: 'equity', change: -8 },
            { resource: 'influence', change: 15 },
            { resource: 'connections', change: 15 },
          ],
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
        },
        preview: '本土影响力大增，与政策资源联系更深',
      },
      {
        id: 'empire_001_hk',
        text: '登陆港股，走中西兼容之路',
        effects: {
          specialFlag: 'listed_hk',
          resourceEffects: [
            { resource: 'assets', change: 70 },
            { resource: 'equity', change: -7 },
            { resource: 'influence', change: 16 },
            { resource: 'connections', change: 10 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'ambition', change: 3 },
          ],
        },
        preview: '稳健融资，国际化与灵活性兼得',
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1000 },
    ],
    probability: 0.35,
    unique: true,
    minAge: 32,
  },
  {
    id: 'empire_002',
    stage: 'empire',
    type: 'neutral',
    title: '全球版图的第一根旗杆',
    description: '国内市场已近天花板，董事会将地图摊开在你面前：东南亚的增量用户、中东的资本、欧洲的品牌信用、北美的技术高地。国际扩张不只是复制模式，更是与陌生制度、文化和权力结构的正面交锋。',
    choices: [
      {
        id: 'empire_002_aggressive',
        text: '大举出海，快速建立区域总部',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 45 },
            { resource: 'influence', change: 15 },
            { resource: 'connections', change: 10 },
            { resource: 'equity', change: -5 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 4 }],
        },
      },
      {
        id: 'empire_002_cautious',
        text: '先设办事处，谨慎试水',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 18 },
            { resource: 'influence', change: 8 },
            { resource: 'connections', change: 6 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1000 },
    ],
    probability: 0.32,
    unique: true,
    minAge: 33,
  },
  {
    id: 'empire_003',
    stage: 'empire',
    type: 'negative',
    title: '反垄断铁幕降下',
    description: '监管机构突然发出调查函，市场支配地位、二选一协议、数据壁垒、并购定价，所有旧账被摊上台面。电视新闻滚动播报你的集团名，投资者开始恐慌，竞争对手则在暗处举杯庆祝。帝国越庞大，越难逃离聚光灯的审判。',
    choices: [
      {
        id: 'empire_003_cooperate',
        text: '全面配合调查，主动整改',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -25 },
            { resource: 'influence', change: 6 },
            { resource: 'equity', change: -5 },
          ],
          attributeEffects: [{ attribute: 'mentality', change: 2 }],
        },
      },
      {
        id: 'empire_003_lobby',
        text: '集中公关资源，压缩处罚范围',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -18 },
            { resource: 'connections', change: 10 },
            { resource: 'influence', change: -5 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 1 }],
        },
      },
      {
        id: 'empire_003_fight',
        text: '强硬应对，拒绝认定垄断',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -40 },
            { resource: 'influence', change: -10 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -6 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1200 },
    ],
    probability: 0.24,
    unique: true,
    minAge: 34,
  },
  {
    id: 'empire_004',
    stage: 'empire',
    type: 'positive',
    title: '以善意重塑帝国的名望',
    description: '在财富几近无边之后，你第一次意识到，真正长久的权力不只来自资产负债表，还来自公众心中的道义合法性。乡村教育、医疗基金、灾后重建、基础科研资助，你的名字可以出现在慈善榜，也可以出现在冷漠富豪的名单里。',
    choices: [
      {
        id: 'empire_004_foundation',
        text: '成立大型公益基金会',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -20 },
            { resource: 'influence', change: 16 },
            { resource: 'connections', change: 8 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }],
        },
      },
      {
        id: 'empire_004_targeted',
        text: '聚焦教育与科研，长期投入',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -15 },
            { resource: 'influence', change: 12 },
            { resource: 'techPoints', change: 8 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 2 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1000 },
    ],
    probability: 0.28,
    unique: true,
    minAge: 33,
  },
  {
    id: 'empire_005',
    stage: 'empire',
    type: 'neutral',
    title: '政商边界上的晚宴',
    description: '一场闭门晚宴，座上宾既有行业监管者，也有地方发展要员。酒杯轻碰之间，没有人说得太直白，但每一句客套都在交换真正的筹码：项目落地、税收优惠、牌照审批与未来数年的安全边界。',
    choices: [
      {
        id: 'empire_005_regional',
        text: '重点深耕地方合作，换取落地支持',
        effects: {
          resourceEffects: [
            { resource: 'connections', change: 12 },
            { resource: 'influence', change: 8 },
            { resource: 'assets', change: 15 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 2 }],
        },
      },
      {
        id: 'empire_005_distance',
        text: '保持边界，避免过深卷入',
        effects: {
          resourceEffects: [
            { resource: 'influence', change: 5 },
            { resource: 'connections', change: 4 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 1 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1000 },
    ],
    probability: 0.3,
    unique: true,
    minAge: 34,
  },
  {
    id: 'empire_006',
    stage: 'empire',
    type: 'critical',
    title: '继承人计划',
    description: '你开始意识到，真正的帝国不是赚到多少，而是你退场之后谁还能继续掌舵。家族成员、职业经理人、天才晚辈、忠诚老臣，每个人都在暗中争夺你尚未宣布的未来。培养继承人，实则是在决定帝国的下一种形态。',
    choices: [
      {
        id: 'empire_006_family',
        text: '亲自培养家族继承人',
        effects: {
          resourceEffects: [
            { resource: 'influence', change: 10 },
            { resource: 'equity', change: 6 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 2 }],
        },
      },
      {
        id: 'empire_006_professional',
        text: '建立职业经理人制度',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 20 },
            { resource: 'influence', change: 8 },
            { resource: 'connections', change: 6 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
        },
      },
      {
        id: 'empire_006_compete',
        text: '让候选人公开竞争上位',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 10 },
            { resource: 'influence', change: -6 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -4 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1400 },
    ],
    probability: 0.2,
    unique: true,
    minAge: 40,
  },
  {
    id: 'empire_007',
    stage: 'empire',
    type: 'negative',
    title: '做空报告的黑色清晨',
    description: '开盘前，一份数十页的英文做空报告席卷市场。匿名机构指控你财务造假、关联交易、利润虚增，措辞凌厉，图表精准，连海外社交平台都在疯传。你的手机被董事、投行与媒体同时打爆，帝国的信用正在被每一秒钟吞噬。',
    choices: [
      {
        id: 'empire_007_buyback',
        text: '宣布回购，强行稳定股价',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -35 },
            { resource: 'influence', change: 8 },
            { resource: 'equity', change: 5 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
        },
      },
      {
        id: 'empire_007_disclose',
        text: '公开全部关键数据，正面回应',
        effects: {
          resourceEffects: [
            { resource: 'influence', change: 10 },
            { resource: 'assets', change: -12 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: 2 }],
        },
      },
      {
        id: 'empire_007_counter',
        text: '启动跨境诉讼，反击做空者',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -22 },
            { resource: 'influence', change: -4 },
            { resource: 'connections', change: 8 },
          ],
          attributeEffects: [{ attribute: 'mentality', change: -3 }, { attribute: 'ambition', change: 4 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1100 },
    ],
    probability: 0.22,
    unique: true,
    minAge: 34,
  },
  {
    id: 'empire_008',
    stage: 'empire',
    type: 'neutral',
    title: '创始人神话工程',
    description: '顾问团队向你递上一份长达百页的个人品牌方案：纪录片、人物专访、名校演讲、传记出版、慈善形象、审美升级。资本市场不只买公司，也买创始人的叙事。问题在于，神话一旦被制造，就要用更大的代价去维护。',
    choices: [
      {
        id: 'empire_008_icon',
        text: '全力打造时代企业家形象',
        effects: {
          resourceEffects: [
            { resource: 'influence', change: 14 },
            { resource: 'assets', change: -10 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 4 }],
        },
      },
      {
        id: 'empire_008_low_profile',
        text: '保持低调，让产品替你说话',
        effects: {
          resourceEffects: [
            { resource: 'techPoints', change: 6 },
            { resource: 'influence', change: 5 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 2 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1000 },
    ],
    probability: 0.31,
    unique: true,
    minAge: 33,
  },
  {
    id: 'empire_009',
    stage: 'empire',
    type: 'positive',
    title: '舆论工厂与内容王国',
    description: '你发现真正支配时代情绪的，不只是商品与技术，而是信息流。短视频平台、新闻门户、影视制作公司、直播矩阵、意见领袖基金，一旦构成闭环，市场会为你定价，公众也会按你的节拍愤怒和欢呼。',
    choices: [
      {
        id: 'empire_009_buy_media',
        text: '收购头部媒体资产，建立传播矩阵',
        effects: {
          specialFlag: 'media_empire',
          resourceEffects: [
            { resource: 'assets', change: -30 },
            { resource: 'influence', change: 20 },
            { resource: 'connections', change: 10 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'ambition', change: 4 }],
        },
      },
      {
        id: 'empire_009_content',
        text: '自建内容平台，慢慢培育话语权',
        effects: {
          specialFlag: 'media_empire',
          resourceEffects: [
            { resource: 'assets', change: -18 },
            { resource: 'influence', change: 14 },
            { resource: 'techPoints', change: 6 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 2 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1300 },
    ],
    probability: 0.18,
    unique: true,
    minAge: 35,
  },
  {
    id: 'empire_010',
    stage: 'empire',
    type: 'critical',
    title: '世纪并购案：跨界吞并',
    description: '投行带来了一份足以震动市场的提案：收购一家顶级生物制药公司，把你的科技帝国与生命科学绑定在一起。支持者说这是通往下一个时代的船票，反对者说你正在用资本傲慢去吞噬一个完全陌生的深水区。',
    choices: [
      {
        id: 'empire_010_biotech',
        text: '拿下生物医药巨头，押注未来医疗',
        effects: {
          specialFlag: 'acquired_biotech',
          resourceEffects: [
            { resource: 'assets', change: -45 },
            { resource: 'techPoints', change: 18 },
            { resource: 'influence', change: 12 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 4 }],
        },
      },
      {
        id: 'empire_010_finance',
        text: '转而收购金融平台，构建资本闭环',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -35 },
            { resource: 'influence', change: 10 },
            { resource: 'connections', change: 12 },
            { resource: 'equity', change: 5 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 2 }],
        },
      },
      {
        id: 'empire_010_delay',
        text: '暂缓并购，继续观察行业窗口',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 8 },
            { resource: 'techPoints', change: 5 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 1 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1500 },
    ],
    probability: 0.2,
    unique: true,
    minAge: 35,
  },
  {
    id: 'empire_011',
    stage: 'empire',
    type: 'neutral',
    title: '第二次跨界收购：文娱之门',
    description: '一家老牌传媒集团因债务危机濒临崩塌，它拥有庞大的版权库、电视网络与造星机器。你的团队判断，这是一次把商业影响力转化为文化影响力的绝佳机会。资本收购资产，而你想收购的是一整代人的注意力。',
    choices: [
      {
        id: 'empire_011_media',
        text: '并购传媒集团，掌控文化扩音器',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -28 },
            { resource: 'influence', change: 16 },
            { resource: 'connections', change: 8 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 3 }],
        },
      },
      {
        id: 'empire_011_pass',
        text: '放弃收购，避免整合泥潭',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 10 },
            { resource: 'influence', change: 4 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 2 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1250 },
    ],
    probability: 0.23,
    unique: true,
    minAge: 35,
  },
  {
    id: 'empire_012',
    stage: 'empire',
    type: 'neutral',
    title: '第二条海外战线',
    description: '第一阶段的国际化只是建立据点，如今真正的挑战是把本土模式嵌入全球规则。海外合规团队警告你：每一个市场都有不同的底线，每一次增长都要先向制度缴税。可你也知道，慢一步，就会被另一位野心家抢走整个大陆。',
    choices: [
      {
        id: 'empire_012_localize',
        text: '重金本地化运营，深耕长期市场',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -20 },
            { resource: 'influence', change: 12 },
            { resource: 'connections', change: 10 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
        },
      },
      {
        id: 'empire_012_export',
        text: '直接输出成熟体系，抢占速度优势',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 35 },
            { resource: 'influence', change: 8 },
            { resource: 'equity', change: -5 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -3 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1350 },
    ],
    probability: 0.24,
    unique: true,
    minAge: 36,
  },
  {
    id: 'empire_013',
    stage: 'empire',
    type: 'negative',
    title: '军事工业的隐秘邀约',
    description: '一份保密级别极高的合作邀请摆在你桌上。军工系统希望你的制造能力、算法平台与供应链效率服务于新一代装备计划。利润惊人，门槛极高，风险也同样超乎寻常。一旦踏入，这将不只是商业选择，而是把帝国与国家机器绑定。',
    choices: [
      {
        id: 'empire_013_enter',
        text: '进入军工体系，争夺核心订单',
        effects: {
          specialFlag: 'military_contractor',
          resourceEffects: [
            { resource: 'assets', change: 40 },
            { resource: 'influence', change: 14 },
            { resource: 'militaryPower', change: 12 },
            { resource: 'connections', change: 10 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 4 }],
        },
      },
      {
        id: 'empire_013_dualuse',
        text: '只做军民两用技术，保持缓冲',
        effects: {
          specialFlag: 'military_contractor',
          resourceEffects: [
            { resource: 'assets', change: 18 },
            { resource: 'techPoints', change: 10 },
            { resource: 'influence', change: 8 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 2 }],
        },
      },
      {
        id: 'empire_013_decline',
        text: '婉拒邀约，继续做纯商业帝国',
        effects: {
          resourceEffects: [
            { resource: 'influence', change: -3 },
          ],
          attributeEffects: [{ attribute: 'mentality', change: 3 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1400 },
    ],
    probability: 0.17,
    unique: true,
    minAge: 36,
  },
  {
    id: 'empire_014',
    stage: 'empire',
    type: 'positive',
    title: '点燃未来的研究圣殿',
    description: '你决定不再只做追逐利润的资本家，而要建造一座真正改变时代的研究机构。这里将聚集最顶尖的科学家、工程师与狂想者，去研发那些暂时无用、但终将改变世界的技术。烧钱是必然的，可一旦成功，历史会把名字记得比市值更久。',
    choices: [
      {
        id: 'empire_014_open_lab',
        text: '建立开放式尖端研究院',
        effects: {
          specialFlag: 'tech_lab',
          resourceEffects: [
            { resource: 'assets', change: -25 },
            { resource: 'techPoints', change: 20 },
            { resource: 'influence', change: 10 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
        },
      },
      {
        id: 'empire_014_secret_lab',
        text: '设立封闭实验室，保留全部成果',
        effects: {
          specialFlag: 'tech_lab',
          resourceEffects: [
            { resource: 'assets', change: -18 },
            { resource: 'techPoints', change: 15 },
            { resource: 'equity', change: 5 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1200 },
    ],
    probability: 0.21,
    unique: true,
    minAge: 35,
  },
  {
    id: 'empire_015',
    stage: 'empire',
    type: 'negative',
    title: '恶意收购防御战',
    description: '一家国际资本集团开始在二级市场悄悄扫货，你的法务团队深夜确认：对方正在组织恶意收购。消息还未公开，但战鼓已经敲响。帝国最危险的时候，不是亏损，而是控制权开始从你手中滑落。',
    choices: [
      {
        id: 'empire_015_poison',
        text: '启动毒丸计划，强力稀释对手',
        effects: {
          resourceEffects: [
            { resource: 'equity', change: -8 },
            { resource: 'influence', change: 6 },
            { resource: 'assets', change: -12 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
        },
      },
      {
        id: 'empire_015_whiteknight',
        text: '引入白衣骑士，与友方结盟',
        effects: {
          resourceEffects: [
            { resource: 'connections', change: 12 },
            { resource: 'equity', change: -5 },
            { resource: 'influence', change: 8 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 3 }],
        },
      },
      {
        id: 'empire_015_buyback',
        text: '大规模回购股份，稳住控制权',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -30 },
            { resource: 'equity', change: 8 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -3 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1300 },
    ],
    probability: 0.19,
    unique: true,
    minAge: 36,
  },
  {
    id: 'empire_016',
    stage: 'empire',
    type: 'negative',
    title: '寒潮席卷资本世界',
    description: '全球流动性骤然收紧，需求崩塌、融资冻结、供应链动荡，昨天还高歌猛进的行业在一周之内集体失速。市场看着你的帝国，不再问能飞多高，而是问能不能活过这个冬天。危机之中，最贵的是现金，最稀缺的是定力。',
    choices: [
      {
        id: 'empire_016_cut',
        text: '大规模收缩战线，先活下来',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -15 },
            { resource: 'equity', change: 5 },
            { resource: 'influence', change: -6 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 1 }],
        },
      },
      {
        id: 'empire_016_buydip',
        text: '逆势抄底，低价收购资产',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 35 },
            { resource: 'influence', change: 10 },
            { resource: 'equity', change: -6 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 5 }, { attribute: 'mentality', change: -5 }],
        },
      },
      {
        id: 'empire_016_state',
        text: '争取政策支持与授信保护',
        effects: {
          resourceEffects: [
            { resource: 'connections', change: 10 },
            { resource: 'assets', change: 12 },
            { resource: 'influence', change: 6 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 2 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1100 },
    ],
    probability: 0.22,
    unique: true,
    minAge: 35,
  },
  {
    id: 'empire_017',
    stage: 'empire',
    type: 'neutral',
    title: '权力网络的隐形注资',
    description: '一群资深顾问向你建议，在合法框架内加大政策研究捐助、公共事务基金和行业智库投入。表面上这是责任与参与，实质上却是为未来十年的制度座位提前买票。你比任何人都明白，影响规则的人，往往比遵守规则的人赚得更多。',
    choices: [
      {
        id: 'empire_017_donate',
        text: '系统投入公共事务，扩大政策影响',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -18 },
            { resource: 'influence', change: 15 },
            { resource: 'connections', change: 14 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 3 }],
        },
      },
      {
        id: 'empire_017_keep_clean',
        text: '控制尺度，只做公开透明支持',
        effects: {
          resourceEffects: [
            { resource: 'influence', change: 8 },
            { resource: 'connections', change: 6 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 1 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1200 },
    ],
    probability: 0.23,
    unique: true,
    minAge: 37,
  },
  {
    id: 'empire_018',
    stage: 'empire',
    type: 'neutral',
    title: '奢华生活与权力审美',
    description: '超级游艇、私人岛屿、酒庄、收藏级超跑、定制艺术馆，财富终于开始从数字变成可触摸的生活方式。顾问提醒你，这些消费不只是享受，也是身份符号。但在公众情绪日渐敏感的时代，奢华本身也可能成为一种危险的宣言。',
    choices: [
      {
        id: 'empire_018_show',
        text: '高调享受，展示成功者的顶级生活',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -22 },
            { resource: 'influence', change: 6 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 4 }],
        },
      },
      {
        id: 'empire_018_private',
        text: '低调消费，把奢华藏在私人世界',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -12 },
            { resource: 'influence', change: 3 },
          ],
          attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'intelligence', change: 1 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1000 },
    ],
    probability: 0.26,
    unique: true,
    minAge: 34,
  },
  {
    id: 'empire_019',
    stage: 'empire',
    type: 'critical',
    title: '碑铭、基金与永恒姓氏',
    description: '你的幕僚开始讨论一个比赚钱更漫长的问题：你死后，这个帝国将以怎样的方式继续存在？家族信托、永久基金会、双层股权、慈善大学、城市地标，每一种设计都在试图回答同一个问题——你想留下的是财富，还是秩序。',
    choices: [
      {
        id: 'empire_019_trust',
        text: '设立家族信托，确保控制权传承',
        effects: {
          resourceEffects: [
            { resource: 'equity', change: 10 },
            { resource: 'influence', change: 8 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
        },
      },
      {
        id: 'empire_019_foundation',
        text: '把部分财富转入永久公益基金',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -30 },
            { resource: 'influence', change: 18 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }],
        },
      },
      {
        id: 'empire_019_dual',
        text: '双轨并行，既保家族也塑造名望',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -18 },
            { resource: 'equity', change: 6 },
            { resource: 'influence', change: 12 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1500 },
    ],
    probability: 0.18,
    unique: true,
    minAge: 42,
  },
  {
    id: 'empire_020',
    stage: 'empire',
    type: 'negative',
    title: '丑闻爆炸点',
    description: '一则匿名爆料在深夜引爆全网：高管腐败、内部压榨、环境违规、隐私泄露，几十个词条把你的集团钉在热搜顶端。投资人要求说明，员工开始动摇，合作方保持沉默。你第一次清晰地看见，舆论并不是风，它是一把可以切开帝国皮肤的刀。',
    choices: [
      {
        id: 'empire_020_apology',
        text: '公开道歉，立即清洗管理层',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -20 },
            { resource: 'influence', change: 8 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 2 }, { attribute: 'mentality', change: 1 }],
        },
      },
      {
        id: 'empire_020_cover',
        text: '压住舆论口径，内部悄然处理',
        effects: {
          specialFlag: 'pr_cover_up',
          resourceEffects: [
            { resource: 'assets', change: -12 },
            { resource: 'connections', change: 10 },
            { resource: 'influence', change: -8 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: -4 }],
        },
      },
      {
        id: 'empire_020_blame',
        text: '甩锅分公司与个别高管，切割止血',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -10 },
            { resource: 'influence', change: -5 },
            { resource: 'equity', change: 5 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'charisma', change: -3 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1200 },
    ],
    probability: 0.23,
    unique: true,
    minAge: 35,
  },
  {
    id: 'empire_021',
    stage: 'empire',
    type: 'negative',
    title: '第二轮危机公关：数据泄密风暴',
    description: '就在上一轮风波余震未消之时，另一场危机接踵而至。核心平台疑似发生大规模数据泄露，用户、媒体、监管机构几乎同时发难。你的帝国越数字化，越脆弱于一次失守。信任这种东西，建立要十年，坍塌只要十分钟。',
    choices: [
      {
        id: 'empire_021_compensate',
        text: '赔偿用户并升级全部安全系统',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -25 },
            { resource: 'techPoints', change: 10 },
            { resource: 'influence', change: 6 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
        },
      },
      {
        id: 'empire_021_minimize',
        text: '淡化事故规模，争取时间止血',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -8 },
            { resource: 'influence', change: -8 },
            { resource: 'connections', change: 8 },
          ],
          attributeEffects: [{ attribute: 'mentality', change: -4 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1250 },
    ],
    probability: 0.2,
    unique: true,
    minAge: 36,
  },
  {
    id: 'empire_022',
    stage: 'empire',
    type: 'neutral',
    title: '与宿敌的同盟或战争',
    description: '那个曾在无数发布会上与你隔空交锋、在资本市场与你互相狙击的竞争者，终于发来密信。行业过度内卷、价格战烧穿利润、海外巨头开始逼近边境。你们可以联手制定秩序，也可以继续厮杀到只剩一个王。',
    choices: [
      {
        id: 'empire_022_alliance',
        text: '缔结联盟，共同瓜分新市场',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 25 },
            { resource: 'influence', change: 10 },
            { resource: 'connections', change: 8 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 3 }],
        },
      },
      {
        id: 'empire_022_war',
        text: '发动全面战争，把对手打到退场',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -18 },
            { resource: 'influence', change: 12 },
            { resource: 'equity', change: 5 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 5 }, { attribute: 'mentality', change: -4 }],
        },
      },
      {
        id: 'empire_022_wait',
        text: '按兵不动，等待双方犯错',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 8 },
            { resource: 'influence', change: 4 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1300 },
    ],
    probability: 0.21,
    unique: true,
    minAge: 36,
  },
  {
    id: 'empire_023',
    stage: 'empire',
    type: 'positive',
    title: '第二次政商博弈',
    description: '一个战略级新区正在遴选核心产业合伙人，政策红利、土地、牌照与示范资格都近在眼前。你知道这不是简单的招商，而是一次未来十年地位排序。谁能成为样板企业，谁就拥有先行者的合法垄断。',
    choices: [
      {
        id: 'empire_023_commit',
        text: '重仓押注新区，绑定未来政策红利',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 30 },
            { resource: 'connections', change: 15 },
            { resource: 'influence', change: 12 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 4 }],
        },
      },
      {
        id: 'empire_023_limited',
        text: '小规模参与，保留机动空间',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 12 },
            { resource: 'connections', change: 7 },
            { resource: 'influence', change: 6 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 2 }, { attribute: 'mentality', change: 1 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1250 },
    ],
    probability: 0.2,
    unique: true,
    minAge: 37,
  },
  {
    id: 'empire_024',
    stage: 'empire',
    type: 'positive',
    title: '创新实验室的黎明',
    description: '那个被财务部门视为吞金黑洞的创新实验室，终于交出了一份足以让全公司屏息的答卷。新材料、自动化系统、医疗算法、能源模块，一项成果突破了行业极限。多年烧掉的预算，在这一刻像被神明点石成金。',
    choices: [
      {
        id: 'empire_024_scale',
        text: '立即量产，把技术变成护城河',
        effects: {
          resourceEffects: [
            { resource: 'techPoints', change: 15 },
            { resource: 'assets', change: 40 },
            { resource: 'influence', change: 10 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 3 }],
        },
      },
      {
        id: 'empire_024_patent',
        text: '先锁专利与标准，等待最大收益',
        effects: {
          resourceEffects: [
            { resource: 'techPoints', change: 12 },
            { resource: 'equity', change: 6 },
            { resource: 'influence', change: 8 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'tech_lab', operator: '==', value: 'true' },
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1300 },
    ],
    probability: 0.18,
    unique: true,
    minAge: 37,
  },
  {
    id: 'empire_025',
    stage: 'empire',
    type: 'negative',
    title: '创新实验室的废墟',
    description: '另一种可能也终于发生了：多年投入的前沿实验项目在最后阶段全面失效。技术路线被证明错误，首席科学家出走，董事会怒斥你把股东的钱烧成了一场幻觉。帝国最刺痛人的失败，往往不是亏钱，而是承认自己曾真心相信过未来。',
    choices: [
      {
        id: 'empire_025_keep',
        text: '继续投入，赌下一次突破',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -30 },
            { resource: 'techPoints', change: 8 },
            { resource: 'influence', change: -5 },
          ],
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -6 }],
        },
      },
      {
        id: 'empire_025_close',
        text: '关停项目，止损回归主业',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -12 },
            { resource: 'equity', change: 5 },
          ],
          attributeEffects: [{ attribute: 'intelligence', change: 2 }, { attribute: 'mentality', change: 1 }],
        },
      },
      {
        id: 'empire_025_spinout',
        text: '拆分团队，让其独立融资求生',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -8 },
            { resource: 'connections', change: 8 },
            { resource: 'techPoints', change: 5 },
          ],
          attributeEffects: [{ attribute: 'charisma', change: 2 }],
        },
      },
    ],
    conditions: [
      { type: 'flag', target: 'tech_lab', operator: '==', value: 'true' },
      { type: 'flag', target: 'has_company', operator: '==', value: 'true' },
      { type: 'company', target: 'valuation', operator: '>=', value: 1300 },
    ],
    probability: 0.16,
    unique: true,
    minAge: 37,
  },
]
