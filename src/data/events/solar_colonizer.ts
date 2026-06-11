import type { GameEvent } from '../../types/game'

export const solarColonizerEvents: GameEvent[] = [
  // 1. 火星改造——大气工程
  {
    id: 'solar_colonizer_001',
    stage: 'solar_colonizer',
    type: 'critical',
    title: '火星大气改造工程',
    description: '火星殖民地已经运转了数十年，但人类仍然无法离开穹顶呼吸。你的行星工程团队提出了一个跨越百年的宏伟蓝图：改造火星大气层。第一步是选择路径——释放极冠的二氧化碳以增厚大气层，还是通过轨道反射镜加热星球表面，又或者在大气中引入超级温室气体。每条路径都需要数十年，每条路径都可能出错。',
    choices: [
      {
        id: 'release_polar_caps',
        text: '融化火星极冠，释放CO2增厚大气',
        effects: {
          specialFlag: 'mars_terraform_co2',
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'assets', change: -300 }, { resource: 'spaceEnergy', change: -15 }],
        },
        preview: '最直接的路径，但副产品是全球性沙尘暴',
      },
      {
        id: 'orbital_mirrors',
        text: '在火星轨道部署巨型反射镜阵列',
        effects: {
          specialFlag: 'mars_terraform_mirror',
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'assets', change: -400 }, { resource: 'minerals', change: -20 }],
        },
        preview: '将阳光聚焦在红色荒原上，唤醒一颗沉睡的星球',
      },
      {
        id: 'greenhouse_gas',
        text: '投放超级温室气体工厂，化学途径加热大气',
        effects: {
          specialFlag: 'mars_terraform_gas',
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'assets', change: -250 }, { resource: 'minerals', change: -10 }],
        },
        preview: '效率最高的方案，但可控性最低',
      },
    ],
    autoResolve: false,
    probability: 0.8,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 2. 火星磁场方案
  {
    id: 'solar_colonizer_002',
    stage: 'solar_colonizer',
    type: 'critical',
    title: '火星磁场重建计划',
    description: '火星没有全球性磁场，这意味着太阳风会不断剥离大气层——即使你改造了大气，没有磁场保护也是竹篮打水。物理学家团队提出了两个看似疯狂的方案：在火星-太阳L1拉格朗日点放置超导磁铁阵列充当人工磁盾，或者在火星核心引爆核装置试图重启行星发电机。两个方案都没有先例，两个方案都需要人类从未尝试过的工程量级。',
    choices: [
      {
        id: 'l1_magnetic_shield',
        text: '在L1点部署人工磁盾',
        effects: {
          specialFlag: 'mars_magnetic_l1',
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'assets', change: -350 }, { resource: 'spaceEnergy', change: -20 }],
        },
        preview: '一把看不见的伞，为整颗星球遮风挡雨',
      },
      {
        id: 'restart_core',
        text: '尝试重启火星核心发电机',
        effects: {
          specialFlag: 'mars_magnetic_core',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'assets', change: -500 }, { resource: 'minerals', change: -30 }],
          deathRisk: 0.02,
        },
        preview: '如果成功，火星将真正重生为一颗活着的星球',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 3. 木星轨道氦-3能源站
  {
    id: 'solar_colonizer_003',
    stage: 'solar_colonizer',
    type: 'critical',
    title: '木星轨道能源站',
    description: '木星大气中蕴藏着近乎无限的氦-3资源，这种聚变燃料的价值无法用金钱衡量。你的先遣舰队已经抵达木星轨道，在壮丽的巨行星引力场中建立了临时站点。现在要做一个关键决定：在木星的哪颗卫星上建立永久能源采集基地？木卫一伊俄距离最近但火山活动剧烈，木卫二欧罗巴地质稳定但冰层下的海洋是否存在生命仍是个问号。',
    choices: [
      {
        id: 'jupiter_energy_station',
        text: '在木星轨道建立自动化氦-3采集站',
        effects: {
          specialFlag: 'build_base_jupiter_energy',
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: 30 }, { resource: 'assets', change: -400 }, { resource: 'colonies', change: 1 }],
        },
        preview: '木星成为太阳系的能量之心',
      },
      {
        id: 'europa_research',
        text: '优先在欧罗巴建立生命探测科研站',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'assets', change: -300 }],
        },
        preview: '如果冰层下真的有生命，这将是人类历史上最重大的发现',
      },
    ],
    autoResolve: false,
    probability: 0.75,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 4. 小行星带工业区
  {
    id: 'solar_colonizer_004',
    stage: 'solar_colonizer',
    type: 'positive',
    title: '小行星带工业区建设',
    description: '你的采矿舰队在小行星带已经运营多年，积累了丰富的微重力工业经验。现在是时候将零散的采矿作业整合为一个完整的太空工业区了。工程师们提出在谷神星附近建立中心枢纽，利用其微弱的重力和丰富的水冰资源，打造太阳系的工业心脏。',
    choices: [
      {
        id: 'asteroid_mining_hub',
        text: '建立小行星带采矿工业中心',
        effects: {
          specialFlag: 'build_base_asteroid_mining',
          attributeEffects: [{ attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'minerals', change: 30 }, { resource: 'assets', change: -300 }, { resource: 'colonies', change: 1 }],
        },
        preview: '小行星带将成为太阳系文明的工业引擎',
      },
      {
        id: 'distributed_mining',
        text: '维持分布式采矿模式，灵活但不集中',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'minerals', change: 12 }, { resource: 'assets', change: -100 }],
        },
        preview: '分散的网络不容易被一次事故摧毁',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 5. 土卫六泰坦殖民
  {
    id: 'solar_colonizer_005',
    stage: 'solar_colonizer',
    type: 'critical',
    title: '泰坦殖民远征',
    description: '土卫六泰坦，太阳系中唯一拥有浓密大气层的卫星。它的表面流淌着液态甲烷和乙烷的河流与湖泊，浓厚的氮气大气层甚至比地球还要稠密。你的探测器发回的数据令人着迷：泰坦拥有建设自给自足殖民地的一切条件——前提是你能适应零下179度的环境和全然陌生的化学体系。',
    choices: [
      {
        id: 'titan_colony',
        text: '启动泰坦殖民计划，建立人类最远的永久定居点',
        effects: {
          specialFlag: 'build_base_titan_colony',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'colonies', change: 1 }, { resource: 'population', change: 3 }, { resource: 'assets', change: -500 }, { resource: 'influence', change: 10 }],
        },
        preview: '在土星环的光辉下，人类建起了最遥远的家',
      },
      {
        id: 'titan_research_only',
        text: '先建立科研前哨，殖民计划暂缓',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'assets', change: -200 }],
        },
        preview: '谨慎地探索这颗神秘的卫星',
      },
    ],
    autoResolve: false,
    probability: 0.65,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 6. 金星云城
  {
    id: 'solar_colonizer_006',
    stage: 'solar_colonizer',
    type: 'critical',
    title: '金星云中之城',
    description: '金星表面是460度的地狱，但在50公里高度的云层中，温度和气压与地球表面几乎相同。你的材料科学团队开发出了耐硫酸腐蚀的超级气囊材料，使得在金星云层中建造浮空城市成为可能。第一座"云城"的设计方案已经完成：一个直径两公里的圆盘状结构，漂浮在金色云海之上。',
    choices: [
      {
        id: 'venus_cloud_city',
        text: '建设金星云城，在地狱之上缔造天堂',
        effects: {
          specialFlag: 'build_base_venus_colony',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'colonies', change: 1 }, { resource: 'population', change: 2 }, { resource: 'assets', change: -450 }, { resource: 'techPoints', change: 10 }, { resource: 'influence', change: 8 }],
        },
        preview: '人类在金星的硫酸云海上建起了漂浮的伊甸园',
      },
      {
        id: 'venus_probe_only',
        text: '目前只部署无人探测器，云城技术还需验证',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'assets', change: -100 }],
        },
        preview: '对地狱的敬畏是生存的前提',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 7. 太阳系贸易路线
  {
    id: 'solar_colonizer_007',
    stage: 'solar_colonizer',
    type: 'positive',
    title: '太阳系贸易网络',
    description: '随着太阳系各殖民地的发展，一个复杂的星际贸易体系正在形成。月球输出氦-3和钛，火星输出铁矿和食品，小行星带供应稀有金属，木星轨道站提供聚变燃料。数百艘货运飞船穿梭于行星之间，但缺乏统一的贸易标准和货币体系。',
    choices: [
      {
        id: 'unified_trade',
        text: '建立"太阳系贸易联盟"，统一度量衡和数字货币',
        effects: {
          specialFlag: 'solar_trade_union',
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: 4 }],
          resourceEffects: [{ resource: 'assets', change: 200 }, { resource: 'influence', change: 15 }],
        },
        preview: '太阳系经济一体化，你是规则的制定者',
      },
      {
        id: 'free_trade',
        text: '维持自由贸易，让市场自我调节',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 1 }],
          resourceEffects: [{ resource: 'assets', change: 100 }, { resource: 'influence', change: 5 }],
        },
        preview: '自由市场催生创新，但也孕育混乱',
      },
    ],
    autoResolve: false,
    probability: 0.65,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 8. 殖民地文化分化
  {
    id: 'solar_colonizer_008',
    stage: 'solar_colonizer',
    type: 'neutral',
    title: '殖民地文化大分化',
    description: '经过数十年的隔离发展，各殖民地开始形成截然不同的文化认同。火星殖民者以"红土之子"自居，发展出了独特的语言俚语和生活习俗；月球人以精密和秩序闻名；小行星带的矿工们则以粗犷和自由散漫著称。地球人开始发现，他们越来越难以理解那些"外星人"——尽管他们的祖先都来自同一个蓝色星球。',
    choices: [
      {
        id: 'cultural_unity',
        text: '推动"人类共同体"文化工程，强化太阳系认同',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'assets', change: -80 }],
        },
        preview: '无论在哪颗星球，我们都是人类',
      },
      {
        id: 'respect_diversity',
        text: '尊重各殖民地的文化独立性',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 5 }],
        },
        preview: '多元化是文明进化的动力',
      },
      {
        id: 'hybrid_culture',
        text: '鼓励跨殖民地文化交流，催生新的混合文化',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'assets', change: -40 }],
        },
        preview: '当火星音乐遇上月球诗歌，新的文明之花绽放',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 9. 水星太阳能站
  {
    id: 'solar_colonizer_009',
    stage: 'solar_colonizer',
    type: 'positive',
    title: '水星太阳能采集站',
    description: '水星，距离太阳最近的行星，表面温度可达430度。但正是这种极端的接近，让它成为了太阳能采集的圣地。你的工程师设计了一种能在极端高温下运作的太阳能采集阵列，效率是地球轨道的六倍。如果建设成功，水星将为整个太阳系殖民地提供近乎无限的能源。',
    choices: [
      {
        id: 'mercury_solar',
        text: '在水星建设大规模太阳能采集站',
        effects: {
          specialFlag: 'build_base_mercury_energy',
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: 35 }, { resource: 'assets', change: -350 }, { resource: 'colonies', change: 1 }],
        },
        preview: '水星成为太阳系的发电厂，源源不断地将阳光转化为文明的动力',
      },
      {
        id: 'orbital_solar',
        text: '放弃着陆方案，改用水星轨道太阳能卫星群',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'spaceEnergy', change: 15 }, { resource: 'assets', change: -200 }],
        },
        preview: '风险更低，但能量采集效率也大打折扣',
      },
    ],
    autoResolve: false,
    probability: 0.65,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 10. 船坞建设
  {
    id: 'solar_colonizer_010',
    stage: 'solar_colonizer',
    type: 'critical',
    title: '太阳系船坞建设',
    description: '随着太阳系殖民的规模不断扩大，你需要在太空中建造更大型的飞船——这些飞船的尺寸已经超出了地球发射能力的极限。在近地轨道或月球轨道建造一座大型太空船坞，成为了战略必须。这座船坞将能建造从货运巨舰到未来的星际飞船在内的各类航天器。',
    choices: [
      {
        id: 'orbital_shipyard',
        text: '在地月L2点建设大型太空船坞',
        effects: {
          specialFlag: 'build_base_shipyard',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'minerals', change: -20 }, { resource: 'assets', change: -400 }, { resource: 'techPoints', change: 10 }],
        },
        preview: '人类文明的造船厂，为星辰大海的征途打造利器',
      },
      {
        id: 'moon_shipyard',
        text: '在月球表面建设船坞，利用月球材料和低重力',
        effects: {
          specialFlag: 'build_base_shipyard',
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'minerals', change: -15 }, { resource: 'assets', change: -350 }, { resource: 'techPoints', change: 8 }],
        },
        preview: '月球成为飞船的摇篮，每一艘都诞生于银灰色的尘土之上',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 11. 欧罗巴生命发现
  {
    id: 'solar_colonizer_011',
    stage: 'solar_colonizer',
    type: 'critical',
    title: '欧罗巴冰下生命',
    description: '你的深海探测器穿透了木卫二欧罗巴十公里厚的冰层，进入了下方漆黑的海洋。传感器开始回传数据……然后，所有人都沉默了。在海底热泉附近，探测器拍摄到了正在蠕动的微生物群落。这不是矿物，不是化学反应的假象——这是生命。太阳系中真的不只有我们。',
    choices: [
      {
        id: 'announce_discovery',
        text: '立即向全人类公布这一发现',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 9 }, { attribute: 'mentality', change: 6 }],
          resourceEffects: [{ resource: 'influence', change: 20 }, { resource: 'techPoints', change: 15 }],
        },
        preview: '人类不再孤独——这句话从今天起不再是哲学命题',
      },
      {
        id: 'study_secretly',
        text: '保密研究，先充分了解这种生命再公布',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 25 }, { resource: 'influence', change: -5 }],
        },
        preview: '科学需要谨慎，公众不一定准备好面对这个事实',
      },
      {
        id: 'quarantine_europa',
        text: '立即隔离欧罗巴，防止生物交叉污染',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'assets', change: -100 }, { resource: 'techPoints', change: 10 }],
        },
        preview: '保护外星生态——这是人类面对未知生命时应有的谦逊',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 12. 军事基地建设
  {
    id: 'solar_colonizer_012',
    stage: 'solar_colonizer',
    type: 'neutral',
    title: '太空军事要塞',
    description: '太阳系中的势力越来越多，冲突的可能性与日俱增。你的战略顾问建议在火星与小行星带之间的关键航道上建设一座军事要塞，配备先进的武器系统和快速反应舰队。这将确保你对太阳系核心贸易路线的控制权——同时也将太空军事化推向一个新高度。',
    choices: [
      {
        id: 'build_military_base',
        text: '建设太空军事要塞',
        effects: {
          specialFlag: 'build_base_military',
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'militaryPower', change: 20 }, { resource: 'assets', change: -350 }, { resource: 'influence', change: -5 }],
        },
        preview: '太空中的堡垒，为和平而备战',
      },
      {
        id: 'patrol_fleet',
        text: '不建固定基地，用巡逻舰队维护秩序',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'militaryPower', change: 10 }, { resource: 'assets', change: -200 }],
        },
        preview: '机动灵活的舰队比固定要塞更适应太空战争',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 13. 太阳系联合政府
  {
    id: 'solar_colonizer_013',
    stage: 'solar_colonizer',
    type: 'neutral',
    title: '太阳系联合政府提案',
    description: '各殖民地代表联名向你递交了一份请愿书，要求成立"太阳系联合政府"。他们认为，一个统一的政治框架对于协调星际事务、解决纠纷和分配资源至关重要。但地球上的传统国家对此强烈抵触，认为这是对国家主权的根本侵蚀。你站在历史的十字路口。',
    choices: [
      {
        id: 'solar_federation',
        text: '推动成立太阳系联邦政府',
        effects: {
          specialFlag: 'solar_federation',
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'ambition', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 20 }, { resource: 'assets', change: -200 }],
        },
        preview: '你将成为太阳系联邦的缔造者',
      },
      {
        id: 'loose_alliance',
        text: '建立松散的殖民地联盟，保留各自自治权',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }],
        },
        preview: '灵活的联盟比刚性的政府更容易被接受',
      },
      {
        id: 'personal_rule',
        text: '以你个人的权威统合太阳系事务',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 7 }, { attribute: 'charisma', change: -5 }],
          resourceEffects: [{ resource: 'influence', change: 15 }, { resource: 'militaryPower', change: 5 }],
        },
        preview: '太阳系需要的不是政府，而是一个有远见的独裁者——你',
      },
    ],
    autoResolve: false,
    probability: 0.55,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 14. 第一次太阳系战争风险
  {
    id: 'solar_colonizer_014',
    stage: 'solar_colonizer',
    type: 'negative',
    title: '太阳系战争阴云',
    description: '火星独立派武装扣押了一艘载有地球物资的货运舰，声称是对"殖民压迫"的正当抵抗。消息传到地球，民族主义情绪迅速升温，几个航天大国调集了近地轨道军事力量，要求"无条件释放"。你的情报显示，火星地下军火库中已经储备了足以摧毁环火轨道的动能武器。人类可能即将迎来第一次行星际战争。',
    choices: [
      {
        id: 'mediate_peace',
        text: '作为中间人积极斡旋，阻止战争爆发',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 7 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'influence', change: 15 }, { resource: 'assets', change: -100 }],
        },
        preview: '和平需要代价，但远比战争的代价小',
      },
      {
        id: 'support_mars',
        text: '支持火星自治权，站在殖民地一方',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'charisma', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: -10 }, { resource: 'colonies', change: 1 }],
        },
        preview: '你选择了未来，但地球不会轻易原谅',
      },
      {
        id: 'military_intervention',
        text: '用你的军事力量强制维和',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'militaryPower', change: -10 }, { resource: 'influence', change: 8 }, { resource: 'assets', change: -200 }],
          deathRisk: 0.02,
        },
        preview: '铁腕维和——你将成为太阳系的警察',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 15. 第一代真正的太空人
  {
    id: 'solar_colonizer_015',
    stage: 'solar_colonizer',
    type: 'neutral',
    title: '太空原住民的崛起',
    description: '在太空中出生并长大的第一代人已经成年了。他们从未踩过地球的土地，从未呼吸过天然大气，从未在自然重力下行走。他们的骨骼更适应低重力，他们的眼睛更适应人工光线，他们的文化认同完全不同于地球人。有些人称他们为"新人类"，有些人称他们为"太空异种"。他们自己则简单地说："我们是星辰之子。"',
    choices: [
      {
        id: 'embrace_new_humans',
        text: '承认太空原住民的独特身份和权利',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'population', change: 3 }],
        },
        preview: '人类的进化不再局限于一颗星球',
      },
      {
        id: 'integration_program',
        text: '推动太空人与地球人的融合，避免种群分化',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'assets', change: -60 }, { resource: 'influence', change: 5 }],
        },
        preview: '我们是一个物种，无论生于何处',
      },
    ],
    autoResolve: false,
    probability: 0.55,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 16. 太阳风暴全系统危机
  {
    id: 'solar_colonizer_016',
    stage: 'solar_colonizer',
    type: 'negative',
    title: '超级太阳风暴',
    description: '太阳监测网发出了最高级别的卡灵顿级超级风暴预警。一次规模空前的日冕物质抛射正以每秒3000公里的速度向内太阳系扩散。水星和金星轨道内的所有设施都将在数小时内被高能粒子洗礼，火星和小行星带也将在24小时内受到波及。这是太阳系殖民以来面临的最大自然灾害。',
    choices: [
      {
        id: 'system_wide_alert',
        text: '启动全太阳系紧急避难程序',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -8 }],
          resourceEffects: [{ resource: 'assets', change: -150 }, { resource: 'spaceEnergy', change: -10 }, { resource: 'minerals', change: -5 }],
        },
        preview: '准备应对太阳的怒吼，希望防护体系经得住考验',
      },
      {
        id: 'sacrifice_outer',
        text: '优先保护核心殖民地，放弃外围无人设施',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'assets', change: -80 }, { resource: 'minerals', change: -15 }, { resource: 'spaceEnergy', change: -5 }],
        },
        preview: '断臂求生，外围基地的损失将极为惨重',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 17. 太阳系奥运会
  {
    id: 'solar_colonizer_017',
    stage: 'solar_colonizer',
    type: 'positive',
    title: '第一届太阳系运动会',
    description: '火星殖民地提议举办第一届"太阳系运动会"，邀请所有殖民地派出代表队参加。比赛项目既有传统的田径和球类（在不同重力下进行），也有全新的太空项目：零重力体操、小行星攀岩、太空游泳（在封闭水球中）。这不仅是体育盛事，更是凝聚太阳系各文明的象征。',
    choices: [
      {
        id: 'host_games',
        text: '全力支持并赞助太阳系运动会',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 12 }, { resource: 'assets', change: -100 }],
        },
        preview: '竞技场上的友谊，比任何条约都能拉近殖民地的距离',
      },
      {
        id: 'minimal_involvement',
        text: '象征性参与，把资源留给更重要的事',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 3 }],
        },
        preview: '体育很好，但宇宙不等人',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // === 以下为可重复事件 (8个) ===

  // 18. 殖民地独立运动（可重复）
  {
    id: 'solar_colonizer_r01',
    stage: 'solar_colonizer',
    type: 'negative',
    title: '殖民地独立风潮',
    description: '火星最大的穹顶城市"新北京"爆发了大规模示威，殖民者挥舞着自行设计的红色星球旗帜，高喊"火星人治火星"。独立派领袖发表了措辞激烈的独立宣言，要求脱离地球管辖。',
    descriptionVariants: [
      '小行星带的矿工联合会宣布"采矿主权法案"，声称所有在小行星带开采的资源归矿工所有，拒绝向地球和你缴纳任何税费。数十座采矿站同时降下了地球旗帜，升起了锤头与星辰的矿工旗。',
      '泰坦殖民地的第二代居民组成了"外太阳系联盟"，宣称他们与内太阳系的利益已经完全不同。他们切断了与地球的政治通讯频道，只保留了贸易和科研联络。沉默本身就是一种宣言。',
    ],
    choices: [
      {
        id: 'negotiate_autonomy',
        text: '承认殖民地的自治权，谈判新型从属关系',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: -5 }, { resource: 'assets', change: -50 }],
        },
        preview: '让步是为了保全大局，但让步也会传染',
      },
      {
        id: 'suppress_movement',
        text: '坚决镇压独立运动，维护统一',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'charisma', change: -8 }],
          resourceEffects: [{ resource: 'militaryPower', change: -5 }, { resource: 'influence', change: -8 }],
          deathRisk: 0.01,
        },
        preview: '武力可以压制声音，但无法消灭思想',
      },
      {
        id: 'reform_governance',
        text: '推行政治改革，增加殖民地代表权',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'assets', change: -30 }],
        },
        preview: '用制度化解矛盾，长远之计',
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

  // 19. 太空海盗（可重复）
  {
    id: 'solar_colonizer_r02',
    stage: 'solar_colonizer',
    type: 'negative',
    title: '太空海盗袭击',
    description: '一支不明身份的武装船队在火星-小行星带航线上劫持了你的货运舰队。他们使用改装的采矿激光器作为武器，干扰了通讯信号，像幽灵一样从小行星的阴影中出现。被劫物资价值不菲，更重要的是，太阳系贸易路线的安全信心正在崩塌。',
    descriptionVariants: [
      '情报部门截获了一个有组织的太空走私网络的通讯：他们在木星轨道区域的小卫星群中建立了隐秘据点，通过伪造货运编号走私违禁技术和未经检疫的生物样本。你的海关系统形同虚设。',
      '一群自称"自由虚空"的太空游击队在小行星带频繁出没，劫持无人采矿船并将其改装为武装快艇。他们声称是为了"反抗资本垄断"，但实际上就是打劫。几家小型采矿企业已经因为损失惨重而停业。',
    ],
    choices: [
      {
        id: 'anti_piracy_fleet',
        text: '组建反海盗巡逻舰队',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'militaryPower', change: 8 }, { resource: 'assets', change: -100 }],
        },
        preview: '太空需要秩序，秩序需要武力保障',
      },
      {
        id: 'bounty_system',
        text: '设立赏金系统，让私人武装帮你清剿',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'assets', change: -60 }, { resource: 'militaryPower', change: 3 }],
        },
        preview: '以贼制贼，但赏金猎人也可能变成新的麻烦',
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

  // 20. 行星间资源纠纷（可重复）
  {
    id: 'solar_colonizer_r03',
    stage: 'solar_colonizer',
    type: 'negative',
    title: '行星间资源争端',
    description: '火星殖民地和月球基地因为小行星带某颗高价值小行星的开采权发生了严重纠纷。双方都声称自己的探测器先到达，双方都出示了难以验证的时间戳数据。火星方面威胁要切断对月球的食品供应，月球方面则暗示可以关闭氦-3的出口。局势一触即发。',
    descriptionVariants: [
      '木星轨道能源站的氦-3产量下降，各殖民地的能源配额成了争夺焦点。火星要求增加配额以支撑大气改造工程，而地球则强调自身的优先供应权。小行星带矿工们则表示，没有足够的能源他们无法维持采矿作业，整个供应链将崩溃。',
      '金星云城发现其浮空平台的关键材料来源——一种特殊的碳纤维复合物——被水星太阳能站优先征用了。金星方面抗议这是"生存权被经济利益碾压"，而水星方面则指出合同条款完全合法。你的仲裁决定将影响太阳系贸易规则的走向。',
    ],
    choices: [
      {
        id: 'arbitration',
        text: '召开紧急仲裁会议，以公正裁决平息争端',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'assets', change: -30 }],
        },
        preview: '公正的裁决是太阳系法治的基石',
      },
      {
        id: 'force_compromise',
        text: '强制双方各退一步，你的命令不容质疑',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'charisma', change: -3 }],
          resourceEffects: [{ resource: 'influence', change: -3 }, { resource: 'militaryPower', change: 3 }],
        },
        preview: '强权维和，双方都不满但都不敢不从',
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

  // 21. 太阳系经济事件（可重复）
  {
    id: 'solar_colonizer_r04',
    stage: 'solar_colonizer',
    type: 'neutral',
    title: '太阳系经济波动',
    description: '小行星带稀有金属的大规模开采导致铂族金属价格暴跌80%，地球上的传统矿业集团纷纷破产。但太空中的采矿成本依然高昂，你的矿业部门正在亏损边缘挣扎。经济学家们争论不休：这是暂时的市场调整，还是太空经济模式的根本性缺陷？',
    descriptionVariants: [
      '一种基于能源信用的新型加密货币"太阳币"在殖民地之间迅速流行，其价值与氦-3产量直接挂钩。传统金融体系受到严重冲击，地球的央行们束手无策。你的财务顾问建议：要么接受这种新货币，要么禁止它——中间立场已经不存在了。',
      '太阳系物流费用连续三个季度上涨，原因是航道拥堵、燃料价格攀升和太空碎片清理成本增加。几个小型殖民地因为物流成本过高而面临物资短缺。太空经济的高成本结构正在侵蚀殖民扩张的基础。',
    ],
    choices: [
      {
        id: 'economic_reform',
        text: '推行太阳系经济改革，建立价格稳定机制',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'assets', change: 50 }, { resource: 'influence', change: 5 }],
        },
        preview: '经济规则的制定者往往是最大的受益者',
      },
      {
        id: 'market_forces',
        text: '让市场自由调节，阵痛是成长的代价',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'assets', change: -30 }],
        },
        preview: '自由市场自有其智慧，但过渡期会很痛',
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

  // 22. 殖民者健康问题（可重复）
  {
    id: 'solar_colonizer_r05',
    stage: 'solar_colonizer',
    type: 'negative',
    title: '殖民地流行病',
    description: '火星殖民地爆发了一种前所未见的呼吸道感染。病原体似乎是地球上的某种常见细菌在火星低压环境下发生了变异。殖民地的医疗系统不堪重负，已有数十人出现严重症状。更令人担忧的是，这种变异菌株是否会传播到其他殖民地。',
    descriptionVariants: [
      '长期生活在太空中的殖民者开始出现一种被称为"星际骨病"的新型骨骼退化症。即使使用了人工重力和药物干预，30%以上的长期太空居民都出现了不同程度的骨密度丧失。这对太阳系殖民的可持续性提出了严峻挑战。',
      '金星云城的居民中出现了大面积的视力退化问题，原因是云城穹顶材料在长期硫酸侵蚀下微量释放了对视网膜有害的化学物质。目前已有上百人需要进行视网膜修复手术，但云城的医疗条件无法满足如此大量的手术需求。',
    ],
    choices: [
      {
        id: 'emergency_medical',
        text: '紧急调配医疗资源，集中力量攻克疾病',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }, { resource: 'assets', change: -80 }],
        },
        preview: '危机中的医学突破往往能推动整个医疗体系进步',
      },
      {
        id: 'quarantine_colony',
        text: '隔离受感染殖民地，防止扩散',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'charisma', change: -5 }],
          resourceEffects: [{ resource: 'population', change: -2 }, { resource: 'assets', change: -30 }],
        },
        preview: '残酷但必要——一个殖民地的痛苦换取其他所有殖民地的安全',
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

  // 23. 太空走私/黑市（可重复）
  {
    id: 'solar_colonizer_r06',
    stage: 'solar_colonizer',
    type: 'negative',
    title: '太空黑市泛滥',
    description: '情报部门揭露了一个庞大的太空黑市网络：违禁武器、未经检疫的外星生物样本、非法基因改造药剂，甚至还有核材料的交易。黑市的枢纽隐藏在小行星带深处，利用复杂的小行星轨道来规避监控。',
    descriptionVariants: [
      '一种绕过安全协议的黑市改造芯片在殖民者中流传，它可以突破太空服和基地系统的权限限制。虽然方便了个人自由度，但也导致了数起严重的安全事故。更糟糕的是，有人用改造芯片入侵了你的低级安防网络。',
      '非法的意识上传服务在太阳系外围殖民地悄然兴起。一些无照机构号称可以将人的意识备份到量子存储中，但实际上技术极不成熟，已有多人因为"上传失败"而变成了植物人。受害者家属正在酝酿集体诉讼。',
    ],
    choices: [
      {
        id: 'crackdown',
        text: '全面打击太空黑市，投入大量执法资源',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 1 }],
          resourceEffects: [{ resource: 'militaryPower', change: 5 }, { resource: 'assets', change: -80 }, { resource: 'influence', change: 5 }],
        },
        preview: '法律的触手必须延伸到太阳系的每一个角落',
      },
      {
        id: 'regulate_not_ban',
        text: '将部分灰色市场合法化，纳入监管',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'assets', change: 30 }, { resource: 'influence', change: -3 }],
        },
        preview: '堵不如疏，但合法化的边界很难把握',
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

  // 24. 太阳系科技竞赛（可重复）
  {
    id: 'solar_colonizer_r07',
    stage: 'solar_colonizer',
    type: 'positive',
    title: '跨殖民地科技竞赛',
    description: '火星的生物工程团队宣布在基因改造农作物方面取得了重大突破，使得火星温室的产量提升了300%。这一消息刺激了所有殖民地的科研热情，一场非正式的"太阳系科技竞赛"悄然展开。你的科研部门要求增加预算以保持领先地位。',
    descriptionVariants: [
      '木星轨道站的物理学家团队声称发现了一种利用木星磁场进行超高效率发电的新方法，如果验证成功，将彻底改变太阳系的能源格局。消息传出后，各殖民地纷纷加大了基础物理研究的投入。',
      '小行星带的工程师们开发出了一种革命性的太空建筑材料——用小行星上的碳基矿物和少量月球钛合金制成的超轻超强复合板。这种材料的强度是传统太空建材的十倍，重量却只有一半。各殖民地都在争相获取这项技术的授权。',
    ],
    choices: [
      {
        id: 'increase_research',
        text: '大幅增加科研预算，保持技术领先',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'assets', change: -100 }],
        },
        preview: '科技竞赛推动了整个太阳系文明的进步',
      },
      {
        id: 'share_technology',
        text: '推动技术共享，共同进步',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }, { resource: 'influence', change: 8 }],
        },
        preview: '开放的科学是人类文明最好的传统',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 3,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 25. 殖民地供给危机（可重复）
  {
    id: 'solar_colonizer_r08',
    stage: 'solar_colonizer',
    type: 'negative',
    title: '殖民地供给中断',
    description: '连接内外太阳系的主要航线因太空碎片带的季节性膨胀而被迫关闭，数十艘货运飞船滞留在安全区域。外太阳系殖民地的食品和医疗用品供给面临中断风险。泰坦和木星轨道站的库存只能维持六周。',
    descriptionVariants: [
      '一场不明原因的计算机病毒瘫痪了太阳系物流调度中心的自动化系统。所有货运飞船的航线规划、对接调度和货物追踪全部失灵。手动操作虽然可行，但效率只有自动化的十分之一，积压的物资堆积如山。',
      '小行星带采矿工人发动了大规模罢工，要求提高工资和改善生活条件。罢工导致稀有金属产量骤降，依赖这些金属的所有太空制造业被迫减产。供应链的脆弱性暴露无遗——太阳系文明竟然如此依赖一群矿工的劳动意愿。',
    ],
    choices: [
      {
        id: 'emergency_supply',
        text: '动用战略储备，启动紧急航线',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'assets', change: -80 }, { resource: 'minerals', change: -5 }],
        },
        preview: '应急措施解了燃眉之急，但储备消耗殆尽',
      },
      {
        id: 'local_production',
        text: '加速各殖民地的自给自足能力建设',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'assets', change: -60 }],
        },
        preview: '真正的太空文明不能永远依赖地球的脐带',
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
]
