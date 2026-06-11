import type { GameEvent } from '../../types/game'

const hasCompanyCondition = {
  type: 'flag' as const,
  target: 'has_company',
  operator: '==' as const,
  value: 'true',
}

const notSoldCondition = {
  type: 'flag' as const,
  target: 'sold_company',
  operator: '!=' as const,
  value: 'true',
}

export const entrepreneurEvents: GameEvent[] = [
  {
    id: 'entrepreneur_001',
    stage: 'entrepreneur',
    type: 'critical',
    title: '赛道抉择：你的公司要赌哪一边未来？',
    description: '你和最早的一批伙伴挤在一间临时租来的办公室里，白板上写满了商业模型、融资故事和还没兑现的野心。窗外是凌晨两点的城市灯火，屋里是咖啡味、打印纸味和一种叫做“成王败寇”的空气。第一条路一旦选错，未来几年都可能在错误的山谷里狂奔。',
    choices: [
      {
        id: 'entrepreneur_001_ai',
        text: '押注AI与企业SaaS，让机器替人打工',
        effects: {
          specialFlag: 'startup_ai',
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'money', change: -3000000 },
            { resource: 'techPoints', change: 10 },
          ],
        },
        preview: '技术壁垒高，烧钱也快，但天花板惊人',
      },
      {
        id: 'entrepreneur_001_ecom',
        text: '做电商与新消费，去最拥挤的流量战场拼命',
        effects: {
          specialFlag: 'startup_ecom',
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'money', change: -5000000 },
            { resource: 'connections', change: 8 },
          ],
        },
        preview: '用户来得快，补贴烧得更快，赢者通吃',
      },
      {
        id: 'entrepreneur_001_biotech',
        text: '冲进生物科技，拿时间和资本换一个时代突破',
        effects: {
          specialFlag: 'startup_biotech',
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -8000000 },
            { resource: 'techPoints', change: 12 },
          ],
        },
        preview: '研发周期漫长，一旦成功就是改写命运',
      },
      {
        id: 'entrepreneur_001_fintech',
        text: '挑战金融科技，把风控、支付和资本都装进算法里',
        effects: {
          specialFlag: 'startup_fintech',
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 3 },
          ],
          resourceEffects: [
            { resource: 'money', change: -4000000 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '离钱最近，也离监管风暴最近',
      },
    ],
    probability: 1,
    unique: true,
    conditions: [hasCompanyCondition],
    minAge: 25,
  },
  {
    id: 'entrepreneur_002',
    stage: 'entrepreneur',
    type: 'neutral',
    title: '联合创始人名单',
    description: '公司还只有一个模糊的未来，却已经需要一张清晰的组织图。你面前有三个人选：技术天才、销售猛将、老同学老朋友。每个人都能补上你的短板，也都可能在将来成为最难缠的变量。创业从来不是一个人的孤勇，而是一群人把彼此命运绑进同一艘船。',
    choices: [
      {
        id: 'entrepreneur_002_tech',
        text: '拉来技术大神做CTO，产品先活下来再说',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'equity', change: -15 },
            { resource: 'techPoints', change: 10 },
          ],
        },
        preview: '产品力暴涨，但你得分出不少股份',
      },
      {
        id: 'entrepreneur_002_sales',
        text: '招来销冠做合伙人，让公司先把单子签下来',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'equity', change: -12 },
            { resource: 'connections', change: 12 },
          ],
        },
        preview: '市场推进更快，但未来会更讲利益',
      },
      {
        id: 'entrepreneur_002_solo',
        text: '先自己扛着，暂时不设联合创始人',
        effects: {
          specialFlag: 'bootstrap',
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'equity', change: 5 },
            { resource: 'energy', change: -10 },
          ],
        },
        preview: '控制权更稳，但孤军奋战会很累',
      },
    ],
    probability: 0.86,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_003',
    stage: 'entrepreneur',
    type: 'critical',
    title: '股权桌上的第一次沉默',
    description: '公司还没赚到第一块钱，会议桌上却先出现了最危险的东西：沉默。合伙人盯着那张股权分配表，谁都在说“相信彼此”，但每个人都清楚，真正撕裂创业团队的从来不是理想，而是未来那一串还没到账的数字。',
    choices: [
      {
        id: 'entrepreneur_003_equal',
        text: '坚持相对平均，让大家都觉得被尊重',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'equity', change: -10 },
            { resource: 'connections', change: 8 },
          ],
        },
        preview: '团队气氛更稳，但你的控制权被稀释',
      },
      {
        id: 'entrepreneur_003_control',
        text: '保住绝对控股，创始人必须说了算',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'charisma', change: -3 },
          ],
          resourceEffects: [
            { resource: 'equity', change: 5 },
            { resource: 'connections', change: -6 },
          ],
        },
        preview: '方向更统一，但埋下不满的种子',
      },
      {
        id: 'entrepreneur_003_vest',
        text: '引入分期归属和业绩条款，把感情写成规则',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'connections', change: 5 },
            { resource: 'equity', change: -5 },
          ],
        },
        preview: '短期麻烦，长期专业，投资人也更买账',
      },
    ],
    probability: 0.74,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    requireEvents: ['entrepreneur_002'],
  },
  {
    id: 'entrepreneur_004',
    stage: 'entrepreneur',
    type: 'neutral',
    title: 'MVP上线前夜',
    description: '服务器日志像心电图一样跳动，办公室灯光白得发冷。你的团队已经连续熬了三天，外卖盒堆到墙角，白板上的功能清单被划掉又写上。市场不会在乎你有多辛苦，用户只会在第一次打开产品的十秒内决定要不要离开。',
    choices: [
      {
        id: 'entrepreneur_004_launch_fast',
        text: '不等了，先上线抢时间窗口',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'luck', change: 1 },
          ],
          resourceEffects: [
            { resource: 'energy', change: -12 },
            { resource: 'money', change: -1000000 },
          ],
        },
        preview: '可能抢到先机，也可能把半成品送上台面',
      },
      {
        id: 'entrepreneur_004_polish',
        text: '再打磨一个月，把最丑的bug先埋掉',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -2500000 },
            { resource: 'energy', change: -8 },
          ],
        },
        preview: '产品更稳，但现金流开始滴血',
      },
      {
        id: 'entrepreneur_004_pilot',
        text: '只给小范围种子用户试用，先听最狠的批评',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'connections', change: 6 },
            { resource: 'money', change: -1200000 },
          ],
        },
        preview: '节奏慢一点，但能少踩几个致命坑',
      },
    ],
    probability: 0.88,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    requireEvents: ['entrepreneur_001'],
  },
  {
    id: 'entrepreneur_005',
    stage: 'entrepreneur',
    type: 'positive',
    title: '第一批真实付费用户',
    description: '支付后台忽然跳出一笔又一笔小额收入，你盯着数字发了几秒呆。那不是融资到账的虚火，也不是朋友捧场的红包，而是真正愿意掏钱的陌生人。世界第一次用现金回答了你：“你的东西也许真的有价值。”',
    choices: [
      {
        id: 'entrepreneur_005_double_down',
        text: '立刻复盘用户需求，把最受欢迎的功能做深',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'money', change: 6000000 },
            { resource: 'connections', change: 6 },
          ],
        },
        preview: '你开始摸到产品市场匹配的边缘',
      },
      {
        id: 'entrepreneur_005_brand',
        text: '趁热做案例宣传，把口碑打出去',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'luck', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 3500000 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '收入和声量一起涨，市场开始注意你',
      },
    ],
    probability: 0.72,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    requireEvents: ['entrepreneur_004'],
  },
  {
    id: 'entrepreneur_006',
    stage: 'entrepreneur',
    type: 'neutral',
    title: '收入模式到底怎么收钱？',
    description: '产品有人用，却还没形成稳定现金流。会议室里围绕“订阅”“抽佣”“一次性收费”“增值服务”吵成一团。创业公司最可怕的不是没人喜欢，而是所有人都喜欢，却没有人愿意长期付款。',
    choices: [
      {
        id: 'entrepreneur_006_subscription',
        text: '走订阅制，先把长期现金流模型搭起来',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 8000000 },
            { resource: 'equity', change: 3 },
          ],
        },
        preview: '收入更稳定，但增长速度会显得保守',
      },
      {
        id: 'entrepreneur_006_commission',
        text: '走平台抽佣，只要交易起量就能印钞',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'luck', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 12000000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '故事更性感，但增长和风控都更难',
      },
      {
        id: 'entrepreneur_006_custom',
        text: '先做定制项目养团队，活下来再谈理想',
        effects: {
          specialFlag: 'profitable',
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'ambition', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 15000000 },
            { resource: 'energy', change: -6 },
          ],
        },
        preview: '钱会更快到账，但产品节奏容易被客户绑架',
      },
    ],
    probability: 0.76,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    requireEvents: ['entrepreneur_005'],
  },
  {
    id: 'entrepreneur_007',
    stage: 'entrepreneur',
    type: 'neutral',
    title: '天使投资人的深夜电话',
    description: '一位成名已久的天使投资人约你在酒店大堂见面。对方翻着你的BP，语气平静得像在聊天气：“方向有戏，但你们还太早。” 这轮钱既像氧气，也像绳索，能把你拉上去，也能把你绑住。',
    choices: [
      {
        id: 'entrepreneur_007_take_money',
        text: '接受天使轮，先把跑道拉长',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 20000000 },
            { resource: 'equity', change: -10 },
          ],
        },
        preview: '账上有钱了，接下来得跑出更漂亮的数据',
      },
      {
        id: 'entrepreneur_007_strategic',
        text: '只拿能带资源的投资，宁可估值低一点',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 15000000 },
            { resource: 'equity', change: -8 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '钱少一点，但朋友圈子会更值钱',
      },
      {
        id: 'entrepreneur_007_bootstrap',
        text: '拒绝融资，继续自己咬牙撑着',
        effects: {
          specialFlag: 'bootstrap',
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'equity', change: 5 },
            { resource: 'money', change: -5000000 },
          ],
        },
        preview: '控制权更完整，但危险离你更近',
      },
    ],
    probability: 0.63,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    followUpEvents: [
      { choiceId: 'entrepreneur_007_take_money', eventId: 'entrepreneur_010', delayYears: [1, 2], probability: 0.82 },
      { choiceId: 'entrepreneur_007_strategic', eventId: 'entrepreneur_010', delayYears: [1, 2], probability: 0.86 },
      { choiceId: 'entrepreneur_007_bootstrap', eventId: 'entrepreneur_017', delayYears: [1, 2], probability: 0.72 },
    ],
  },
  {
    id: 'entrepreneur_008',
    stage: 'entrepreneur',
    type: 'positive',
    title: '第一波扩招',
    description: '曾经只有几张折叠桌的小团队，忽然要面试十几个人。候选人一批批进来，有的人眼里全是星光，有的人只在乎期权折现后的数字。你第一次真切感受到，公司已经不再只是你的梦想，而是别人愿意押上职业生涯的地方。',
    choices: [
      {
        id: 'entrepreneur_008_senior',
        text: '高薪挖资深骨干，把战斗力直接拉满',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'money', change: -12000000 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '执行力暴涨，但每个月的人力成本像刀一样割肉',
      },
      {
        id: 'entrepreneur_008_young',
        text: '招一批年轻狠人，边打边练',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -6000000 },
            { resource: 'energy', change: -5 },
          ],
        },
        preview: '成本可控，组织磨合却会更费神',
      },
    ],
    probability: 0.7,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_009',
    stage: 'entrepreneur',
    type: 'neutral',
    title: '组织管理第一次失速',
    description: '人一多，问题就不再是“能不能做”，而是“谁说了算”。产品怪销售乱承诺，销售怪技术交付慢，中层在会上点头，转身却各自拉群。你发现创业最难的部分，不是从0到1，而是从一群猛人变成一支部队。',
    choices: [
      {
        id: 'entrepreneur_009_process',
        text: '建立流程、OKR和复盘机制，把混乱关进表格里',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -3000000 },
            { resource: 'energy', change: -4 },
          ],
        },
        preview: '效率会慢慢提升，但短期所有人都不适应',
      },
      {
        id: 'entrepreneur_009_strong',
        text: '你亲自抓关键决策，先用铁腕压住局面',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'charisma', change: -2 },
          ],
          resourceEffects: [
            { resource: 'energy', change: -10 },
            { resource: 'connections', change: -5 },
          ],
        },
        preview: '短期见效，长期会让组织过度依赖你',
      },
      {
        id: 'entrepreneur_009_delegate',
        text: '放权给几个值得信任的人，让他们自己打仗',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'luck', change: 1 },
          ],
          resourceEffects: [
            { resource: 'connections', change: 8 },
            { resource: 'energy', change: 4 },
          ],
        },
        preview: '组织弹性更强，但你得接受不可控',
      },
    ],
    probability: 0.67,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    requireEvents: ['entrepreneur_008'],
  },
  {
    id: 'entrepreneur_010',
    stage: 'entrepreneur',
    type: 'critical',
    title: 'A轮：投资人要的不只是增长',
    description: '路演大厅里灯光刺眼，台下坐着的VC神情冷静得像法官。你讲市场、讲增速、讲未来的行业格局，对方却只盯着一个问题：“这家公司为什么一定是你来赢？” A轮不是拿钱，而是接受资本正式介入命运。',
    choices: [
      {
        id: 'entrepreneur_010_top_vc',
        text: '接受头部基金领投，让公司一夜之间站上牌桌中央',
        effects: {
          specialFlag: 'top_vc_backed',
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'ambition', change: 4 },
          ],
          resourceEffects: [
            { resource: 'money', change: 120000000 },
            { resource: 'equity', change: -18 },
            { resource: 'influence', change: 12 },
          ],
        },
        preview: '名声、资源、压力一起爆炸式上升',
      },
      {
        id: 'entrepreneur_010_conservative',
        text: '拿一笔小一点的A轮，尽量保住更多主动权',
        effects: {
          specialFlag: 'series_a',
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 80000000 },
            { resource: 'equity', change: -12 },
          ],
        },
        preview: '钱够用一阵，故事没那么轰动，但更安全',
      },
      {
        id: 'entrepreneur_010_walk',
        text: '条款太狠，转身离场，继续靠业务和时间换空间',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'equity', change: 5 },
            { resource: 'money', change: -10000000 },
          ],
        },
        preview: '你守住了底线，但也把危险留在了账上',
      },
    ],
    probability: 0.6,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    requireEvents: ['entrepreneur_007'],
    followUpEvents: [
      { choiceId: 'entrepreneur_010_top_vc', eventId: 'entrepreneur_012', delayYears: [2, 3], probability: 0.84 },
      { choiceId: 'entrepreneur_010_conservative', eventId: 'entrepreneur_012', delayYears: [2, 4], probability: 0.72 },
      { choiceId: 'entrepreneur_010_walk', eventId: 'entrepreneur_017', delayYears: [1, 2], probability: 0.68 },
    ],
  },
  {
    id: 'entrepreneur_011',
    stage: 'entrepreneur',
    type: 'negative',
    title: '监管风向突变',
    description: '凌晨两点，行业群突然炸了。新规落地的消息像一盆冰水泼进所有创业者的心脏：合规成本上升、业务边界收紧、原本的增长模型一夜之间多了几道门槛。你终于明白，创业不只是在和市场赛跑，有时还是在和时代的手势猜谜。',
    choices: [
      {
        id: 'entrepreneur_011_compliance',
        text: '立刻补齐合规团队，哪怕现金流被压得喘不过气',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -25000000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '伤得重一点，但能继续活在牌桌上',
      },
      {
        id: 'entrepreneur_011_lobby',
        text: '动用行业关系争取缓冲期和试点资格',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'luck', change: -2 },
          ],
          resourceEffects: [
            { resource: 'connections', change: -8 },
            { resource: 'money', change: -10000000 },
          ],
        },
        preview: '可能争来转机，也可能只是延缓阵痛',
      },
    ],
    probability: 0.49,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_012',
    stage: 'entrepreneur',
    type: 'positive',
    title: 'B轮到账，城市开始记住你的名字',
    description: '这一次，投资人不再把你当成冒险故事，而是开始用“行业头部候选”来描述你。办公室从共享空间搬进写字楼整层，招聘简历暴涨，媒体和同行都开始认真看待你的每一次动作。你知道，真正的战争才刚刚变得昂贵。',
    choices: [
      {
        id: 'entrepreneur_012_scale',
        text: '大举扩张，抢占市场窗口期',
        effects: {
          specialFlag: 'series_b',
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'charisma', change: 3 },
          ],
          resourceEffects: [
            { resource: 'money', change: 300000000 },
            { resource: 'equity', change: -15 },
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '跑得足够快，你会碾过去；慢一步，就会摔得更重',
      },
      {
        id: 'entrepreneur_012_efficiency',
        text: '一边融资一边控成本，把增长做得更健康',
        effects: {
          specialFlag: 'profitable',
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 180000000 },
            { resource: 'equity', change: -10 },
          ],
        },
        preview: '估值没那么炸裂，但公司底盘会更稳',
      },
    ],
    probability: 0.55,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    requireEvents: ['entrepreneur_010'],
    followUpEvents: [
      { choiceId: 'entrepreneur_012_scale', eventId: 'entrepreneur_015', delayYears: [2, 4], probability: 0.78 },
      { choiceId: 'entrepreneur_012_efficiency', eventId: 'entrepreneur_015', delayYears: [3, 5], probability: 0.61 },
    ],
  },
  {
    id: 'entrepreneur_013',
    stage: 'entrepreneur',
    type: 'positive',
    title: '技术突破的那个凌晨',
    description: '实验数据终于出现了你们梦寐以求的曲线，或者算法指标第一次越过行业公认的门槛。整个办公室从死寂突然炸成欢呼，有人摔了咖啡杯，有人红了眼眶。你知道这一刻很少见，它可能是下一轮融资的王牌，也可能是整个公司命运被改写的起点。',
    choices: [
      {
        id: 'entrepreneur_013_patent',
        text: '第一时间申请专利和技术保护，把领先优势锁住',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: 15 },
            { resource: 'money', change: -8000000 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '护城河变深了，但成本也很真实',
      },
      {
        id: 'entrepreneur_013_market',
        text: '立刻商业化，把技术胜利直接翻成订单',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 60000000 },
            { resource: 'techPoints', change: 10 },
          ],
        },
        preview: '收入起飞，但竞争对手也会马上盯上你',
      },
    ],
    probability: 0.51,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_014',
    stage: 'entrepreneur',
    type: 'positive',
    title: '巨头递来合作橄榄枝',
    description: '一家行业巨头约你进总部谈合作。会客室安静得可怕，墙上挂着他们过去十年的并购版图，而你只是其中一个刚露头的新名字。对方愿意给渠道、给客户、给品牌背书，但大公司永远不会白白送你任何东西。',
    choices: [
      {
        id: 'entrepreneur_014_channel',
        text: '签战略渠道合作，借他们的势一口气冲市场',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'luck', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 50000000 },
            { resource: 'connections', change: 12 },
          ],
        },
        preview: '增长会变快，但你会更依赖对方体系',
      },
      {
        id: 'entrepreneur_014_cap',
        text: '只做技术和品牌联动，保留最大独立性',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 10 },
            { resource: 'money', change: 25000000 },
          ],
        },
        preview: '合作没那么深，但你还能自己掌舵',
      },
    ],
    probability: 0.58,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_015',
    stage: 'entrepreneur',
    type: 'positive',
    title: 'C轮：资本把你推向更高的悬崖',
    description: '你的公司估值已经高到让几年前的你不敢相信，会议上讨论的不再是活下来，而是能不能成为那个时代的代名词。C轮的资本出手阔绰，市场的期待也同样凶猛。你终于站上风口最中央，也暴露在所有人的准星之下。',
    choices: [
      {
        id: 'entrepreneur_015_hyper',
        text: '接受大额C轮，冲全国甚至全球第一',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 6 },
            { attribute: 'charisma', change: 3 },
          ],
          resourceEffects: [
            { resource: 'money', change: 500000000 },
            { resource: 'equity', change: -20 },
            { resource: 'influence', change: 15 },
          ],
        },
        preview: '你会被所有人看见，也会被所有人审判',
      },
      {
        id: 'entrepreneur_015_selective',
        text: '只拿必要资金，把节奏留在自己手里',
        effects: {
          specialFlag: 'profitable',
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: 3 },
          ],
          resourceEffects: [
            { resource: 'money', change: 260000000 },
            { resource: 'equity', change: -12 },
          ],
        },
        preview: '名气差一点，生存质量却高很多',
      },
    ],
    probability: 0.43,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    requireEvents: ['entrepreneur_012'],
    followUpEvents: [
      { choiceId: 'entrepreneur_015_hyper', eventId: 'entrepreneur_029', delayYears: [1, 2], probability: 0.76 },
      { choiceId: 'entrepreneur_015_selective', eventId: 'entrepreneur_030', delayYears: [1, 3], probability: 0.58 },
    ],
  },
  {
    id: 'entrepreneur_016',
    stage: 'entrepreneur',
    type: 'neutral',
    title: '出海还是守土？',
    description: '国内市场已经卷成红海，投资人开始问你“什么时候出海”。东南亚、中东、欧洲，每个地方都像是下一张藏宝图，也像是下一处埋伏。你知道国际化能放大故事，也能放大错误。',
    choices: [
      {
        id: 'entrepreneur_016_expand',
        text: '组建海外团队，抢在别人前面落子',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -40000000 },
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '故事更大了，管理难度也成倍上升',
      },
      {
        id: 'entrepreneur_016_wait',
        text: '先把国内打透，别在陌生战场迷路',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 10000000 },
            { resource: 'equity', change: 3 },
          ],
        },
        preview: '增长没那么性感，但你的基本盘更扎实',
      },
    ],
    probability: 0.57,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_017',
    stage: 'entrepreneur',
    type: 'negative',
    title: '现金流悬崖',
    description: '财务负责人把报表推到你面前，声音很轻：“按现在的支出速度，公司还能活四个月。” 屋里一瞬间安静到只剩空调声。你明白，大多数创业故事不是死在没有梦想，而是死在账上数字提前归零。',
    choices: [
      {
        id: 'entrepreneur_017_cut',
        text: '大幅裁员和砍业务，先把公司从悬崖边拉回来',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -6 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 30000000 },
            { resource: 'connections', change: -10 },
          ],
        },
        preview: '续命成功率更高，但团队士气会被重创',
      },
      {
        id: 'entrepreneur_017_borrow',
        text: '四处借钱找过桥资金，把下一口气先续上',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'mentality', change: -4 },
          ],
          resourceEffects: [
            { resource: 'money', change: 50000000 },
            { resource: 'connections', change: -8 },
          ],
        },
        preview: '钱能到账，但你欠下的人情不会自动消失',
      },
      {
        id: 'entrepreneur_017_allin',
        text: '赌最后一把，把仅剩资金砸向最关键的增长战役',
        effects: {
          attributeEffects: [
            { attribute: 'luck', change: -3 },
            { attribute: 'ambition', change: 4 },
          ],
          resourceEffects: [
            { resource: 'money', change: -20000000 },
            { resource: 'energy', change: -10 },
          ],
        },
        preview: '成了就是翻盘，输了就是原地熄火',
      },
    ],
    probability: 0.52,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    followUpEvents: [
      { choiceId: 'entrepreneur_017_cut', eventId: 'entrepreneur_018', delayYears: [1, 1], probability: 0.62 },
      { choiceId: 'entrepreneur_017_borrow', eventId: 'entrepreneur_018', delayYears: [1, 2], probability: 0.56 },
      { choiceId: 'entrepreneur_017_allin', eventId: 'entrepreneur_018', delayYears: [0, 1], probability: 0.8 },
    ],
  },
  {
    id: 'entrepreneur_018',
    stage: 'entrepreneur',
    type: 'negative',
    title: '救命时刻：创始人的身体先撑不住了',
    description: '连续几个月的融资、裁员、客户拜访和无数个通宵，让你在一次路演后台突然眼前发黑。有人扶住你时，你甚至还在想着台上的PPT有没有切对页。创业像一场拉力赛，可很多创始人倒下时，终点线还远得看不见。',
    choices: [
      {
        id: 'entrepreneur_018_hospital',
        text: '立刻住院休养，把公司交给副手短暂接管',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: 3 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -5000000 },
            { resource: 'energy', change: 15 },
          ],
          deathRisk: 0.02,
        },
        preview: '短期会乱，但至少你还活着继续打下一场',
      },
      {
        id: 'entrepreneur_018_push',
        text: '咬牙继续上，告诉所有人你没事',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: -8 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'energy', change: -20 },
            { resource: 'money', change: 8000000 },
          ],
          deathRisk: 0.12,
        },
        preview: '也许能救公司，但你会更接近极限',
      },
      {
        id: 'entrepreneur_018_coceo',
        text: '引入职业经理人或联席CEO，强迫自己从火线上退半步',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'equity', change: -8 },
            { resource: 'money', change: -10000000 },
          ],
          deathRisk: 0.04,
        },
        preview: '控制权会松一点，但公司和你都更有机会活下来',
      },
    ],
    probability: 0.41,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    requireEvents: ['entrepreneur_017'],
  },
  {
    id: 'entrepreneur_019',
    stage: 'entrepreneur',
    type: 'negative',
    title: '核心人才离职',
    description: '你最信任的核心员工把离职信放到桌上时，语气平静得让人发慌。猎头给了他三倍薪水，对手公司还承诺带团队过去。真正让你心凉的不是一个人走了，而是你突然意识到，公司最值钱的资产也许从来都不在账上。',
    choices: [
      {
        id: 'entrepreneur_019_counter',
        text: '提高期权和薪酬，尽一切可能把人留下',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -15000000 },
            { resource: 'equity', change: -5 },
          ],
        },
        preview: '也许能留住人，也可能只是把问题延后',
      },
      {
        id: 'entrepreneur_019_letgo',
        text: '体面放人，顺便重建团队梯队',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -3 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: -8 },
            { resource: 'connections', change: -6 },
          ],
        },
        preview: '短期阵痛明显，但组织会被迫长出新的骨架',
      },
    ],
    probability: 0.54,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_020',
    stage: 'entrepreneur',
    type: 'negative',
    title: '价格战开打',
    description: '最大的竞争对手突然宣布全线降价，补贴力度像是要把整个行业拖进火海。客户群里开始疯狂截图比价，销售团队情绪紧绷，投资人也在问你“要不要跟”。你知道这不是简单的营销动作，而是一场看谁先失血休克的消耗战。',
    choices: [
      {
        id: 'entrepreneur_020_follow',
        text: '跟降！宁可利润流血，也不能让市场份额先丢',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: -4 },
          ],
          resourceEffects: [
            { resource: 'money', change: -60000000 },
            { resource: 'influence', change: 5 },
          ],
        },
        preview: '你能守住一部分地盘，但现金流会被狠狠撕开',
      },
      {
        id: 'entrepreneur_020_differentiate',
        text: '不跟价，转而强调服务、品牌和技术壁垒',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -18000000 },
            { resource: 'techPoints', change: 6 },
          ],
        },
        preview: '会丢掉一批价格敏感用户，但品牌不会被拖进泥潭',
      },
      {
        id: 'entrepreneur_020_niche',
        text: '主动收缩，退到利润更好的细分市场',
        effects: {
          specialFlag: 'profitable',
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'ambition', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 10000000 },
            { resource: 'influence', change: -3 },
          ],
        },
        preview: '战场缩小了，但你可能活得更久',
      },
    ],
    probability: 0.5,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_021',
    stage: 'entrepreneur',
    type: 'neutral',
    title: '抄袭、挖人、复制功能',
    description: '你们刚推出的新功能，竞争对手一周后就几乎原样上线；与此同时，你的HR收到内部消息，对方正在精准挖你最关键的几个人。创业圈从来不讲“像不像”，只讲“活不活”。你第一次感到所谓壁垒，有时薄得像一层纸。',
    choices: [
      {
        id: 'entrepreneur_021_speed',
        text: '加快迭代速度，用执行力把他们甩在后面',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'intelligence', change: 2 },
          ],
          resourceEffects: [
            { resource: 'energy', change: -10 },
            { resource: 'techPoints', change: 8 },
          ],
        },
        preview: '最好的报复是比他们跑得更快',
      },
      {
        id: 'entrepreneur_021_legal',
        text: '发律师函、加保密条款，把规矩立起来',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -8000000 },
            { resource: 'connections', change: -3 },
          ],
        },
        preview: '能震慑一部分人，但也会让行业气氛更僵',
      },
    ],
    probability: 0.66,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_022',
    stage: 'entrepreneur',
    type: 'critical',
    title: '大转向：原来的路也许根本走不通',
    description: '会议从晚上八点吵到凌晨一点，最后所有数据都指向同一个残酷结论：你最初相信的那套增长故事，可能只是一个漂亮误会。继续硬撑，是慢性死亡；立即转向，是把过去几年亲手撕掉一半。创业最疼的时刻，不是失败，而是承认自己曾经判断错了。',
    choices: [
      {
        id: 'entrepreneur_022_full',
        text: '全面转型，砍掉旧业务，把资源押给新方向',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 5 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -40000000 },
            { resource: 'techPoints', change: 10 },
          ],
        },
        preview: '代价巨大，但也许能换来第二条生命',
      },
      {
        id: 'entrepreneur_022_dual',
        text: '保留旧业务现金流，同时小步验证新方向',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -15000000 },
            { resource: 'energy', change: -8 },
          ],
        },
        preview: '更稳，但组织会被两条路线拉扯',
      },
      {
        id: 'entrepreneur_022_refuse',
        text: '拒绝转向，坚信市场终究会理解你',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'luck', change: -4 },
          ],
          resourceEffects: [
            { resource: 'money', change: -25000000 },
            { resource: 'influence', change: -4 },
          ],
        },
        preview: '要么证明你是先知，要么证明你是在执迷不悟',
      },
    ],
    probability: 0.47,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_023',
    stage: 'entrepreneur',
    type: 'negative',
    title: '客户危机爆发',
    description: '一位大客户在社交媒体公开控诉你们：服务故障、数据问题、售后推诿，热搜词条正在往上蹿。客服系统被消息挤爆，合作方开始观望，投资人也发来“今晚聊聊”的短信。公司花三年积累的信用，可能在三小时内被烧光。',
    choices: [
      {
        id: 'entrepreneur_023_apology',
        text: '马上公开道歉并赔偿，用最直接的方式止血',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -30000000 },
            { resource: 'influence', change: -5 },
          ],
        },
        preview: '损失不小，但至少你还掌握叙事主动权',
      },
      {
        id: 'entrepreneur_023_investigate',
        text: '先内部调查，确认事实后再发声明',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -4 },
          ],
          resourceEffects: [
            { resource: 'influence', change: -8 },
            { resource: 'connections', change: -4 },
          ],
        },
        preview: '更谨慎，但舆论不会停下来等你',
      },
      {
        id: 'entrepreneur_023_lawyer',
        text: '强硬发函反击，赌对方夸大其词',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 2 },
            { attribute: 'luck', change: -3 },
          ],
          resourceEffects: [
            { resource: 'money', change: -10000000 },
            { resource: 'influence', change: -10 },
          ],
        },
        preview: '也许能翻盘，也可能把火烧得更高',
      },
    ],
    probability: 0.48,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_024',
    stage: 'entrepreneur',
    type: 'critical',
    title: '收购邀约：卖掉，还是继续赌自己？',
    description: '一家大公司给出了一份让大多数人会心跳加速的收购报价。律师、投资人、家人都在从不同角度劝你：有人说见好就收，有人说这是被时代提前兑现。你盯着那串数字，忽然意识到创业者最难回答的问题，可能不是“能不能赢”，而是“什么时候该下桌”。',
    choices: [
      {
        id: 'entrepreneur_024_sell',
        text: '接受收购，把公司卖个好价钱',
        effects: {
          specialFlag: 'sold_company',
          attributeEffects: [
            { attribute: 'mentality', change: 4 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 350000000 },
            { resource: 'influence', change: 10 },
            { resource: 'equity', change: -20 },
          ],
        },
        preview: '你实现了一次体面的退出，但也亲手结束了这段征程',
      },
      {
        id: 'entrepreneur_024_partial',
        text: '只卖部分老股，拿回安全垫继续战斗',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 120000000 },
            { resource: 'equity', change: -8 },
          ],
        },
        preview: '你把风险卖出去一部分，野心却还留在牌桌上',
      },
      {
        id: 'entrepreneur_024_reject',
        text: '拒绝收购，我还没准备好把梦想卖掉',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 6 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 6 },
            { resource: 'money', change: -5000000 },
          ],
        },
        preview: '这很像英雄叙事，也很像把风险重新抱回怀里',
      },
    ],
    probability: 0.38,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    followUpEvents: [
      { choiceId: 'entrepreneur_024_sell', eventId: 'entrepreneur_030', delayYears: [1, 2], probability: 1 },
      { choiceId: 'entrepreneur_024_partial', eventId: 'entrepreneur_027', delayYears: [1, 2], probability: 0.66 },
    ],
  },
  {
    id: 'entrepreneur_025',
    stage: 'entrepreneur',
    type: 'neutral',
    title: '专利与知识产权拉锯战',
    description: '律师团队把一叠材料摊满整张会议桌：对方指控你侵权，你反过来认为他们挪用了你的核心设计。法庭之外，媒体、客户和投资人都在盯着这场战斗。创业者常说护城河要深，可真正挖到法律层面时，每一铲都是钱。',
    choices: [
      {
        id: 'entrepreneur_025_fight',
        text: '打到底，绝不让核心技术被人踩着过去',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: -3 },
          ],
          resourceEffects: [
            { resource: 'money', change: -35000000 },
            { resource: 'influence', change: 5 },
          ],
        },
        preview: '赢了能立威，输了会很疼',
      },
      {
        id: 'entrepreneur_025_settle',
        text: '和解，拿时间换确定性，把注意力拉回业务',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -15000000 },
            { resource: 'connections', change: 4 },
          ],
        },
        preview: '体面但不解气，你买回了战略专注度',
      },
    ],
    probability: 0.53,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_026',
    stage: 'entrepreneur',
    type: 'neutral',
    title: '公司文化开始变形',
    description: '最初一起熬夜的人越来越少，会议里开始充满“KPI话术”“部门边界”和“这不是我的责任”。你曾经引以为傲的那种拼命、坦诚和极致，正在组织膨胀中一点点被稀释。公司长大了，可灵魂也在变重。',
    choices: [
      {
        id: 'entrepreneur_026_values',
        text: '重新定义价值观和晋升标准，把文化写进制度',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'intelligence', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -5000000 },
            { resource: 'connections', change: 6 },
          ],
        },
        preview: '短期会有人不适，但公司会找回一部分骨相',
      },
      {
        id: 'entrepreneur_026_results',
        text: '先别谈文化，结果出来了文化自然会对',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 15000000 },
            { resource: 'connections', change: -5 },
          ],
        },
        preview: '效率可能提高，但人心会慢慢变得冰冷',
      },
      {
        id: 'entrepreneur_026_retreat',
        text: '你亲自下场带一个小团队，重建最初的战斗样板',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'energy', change: -12 },
            { resource: 'influence', change: 5 },
          ],
        },
        preview: '精神会被重新点燃，但你会再次被榨得很干',
      },
    ],
    probability: 0.62,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_027',
    stage: 'entrepreneur',
    type: 'positive',
    title: '聚光灯终于照到你身上',
    description: '一篇深度报道、一场峰会演讲、一次爆火采访，让你的名字忽然出现在整个创业圈的时间线上。手机开始不停震动，媒体、投资人、猎头、合作方像潮水一样涌来。曝光是放大器，能放大你的光，也能放大你的瑕疵。',
    choices: [
      {
        id: 'entrepreneur_027_ceo_brand',
        text: '主动打造创始人IP，把声量变成公司的护城河',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 15 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '个人品牌会推着公司往上走，也会把你推向前台',
      },
      {
        id: 'entrepreneur_027_lowkey',
        text: '只借报道做业务转化，自己尽量少站到聚光灯中心',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 30000000 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '曝光转成订单，你的生活却还能保留一点安静',
      },
    ],
    probability: 0.46,
    unique: true,
    conditions: [hasCompanyCondition],
  },
  {
    id: 'entrepreneur_028',
    stage: 'entrepreneur',
    type: 'positive',
    title: '政策补贴窗口打开',
    description: '地方政府和产业园区抛出了真金白银的补贴、税收减免和落地政策，尤其对AI、生物科技和新能源相关项目格外热情。几位同行已经开始抢着对接，你也接到了邀请电话。创业有时像冲浪，而政策恰好就是那股能把你顶起来的风。',
    choices: [
      {
        id: 'entrepreneur_028_apply',
        text: '马上申报补贴和专项计划，把能拿的资源都拿到手',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 40000000 },
            { resource: 'connections', change: 8 },
          ],
        },
        preview: '现金流会明显改善，地方资源也会站到你这边',
      },
      {
        id: 'entrepreneur_028_focus',
        text: '补贴只是锦上添花，别让申报工作拖慢主营业务',
        effects: {
          specialFlag: 'profitable',
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 12000000 },
            { resource: 'energy', change: 3 },
          ],
        },
        preview: '少折腾，少分心，钱虽然少一点但节奏更稳',
      },
    ],
    probability: 0.59,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
  },
  {
    id: 'entrepreneur_029',
    stage: 'entrepreneur',
    type: 'neutral',
    title: '董事会的压力测试',
    description: '公司越大，桌子另一端坐着的人越多。董事会开始对预算、增长、扩张节奏提出越来越强的意见，甚至有人暗示“也许需要更职业化的管理结构”。你忽然发现，融资带来的不仅是子弹，还有越来越多的手伸向方向盘。',
    choices: [
      {
        id: 'entrepreneur_029_align',
        text: '主动和董事会结盟，用清晰业绩目标换来更大支持',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'intelligence', change: 2 },
          ],
          resourceEffects: [
            { resource: 'connections', change: 10 },
            { resource: 'equity', change: -5 },
          ],
        },
        preview: '资本会更支持你，但你也得承担更明确的军令状',
      },
      {
        id: 'entrepreneur_029_resist',
        text: '强硬保住创始人主导权，别让公司变成别人账本里的项目',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'mentality', change: -3 },
          ],
          resourceEffects: [
            { resource: 'equity', change: 3 },
            { resource: 'connections', change: -8 },
          ],
        },
        preview: '你守住了锋芒，但下一次分歧可能会更激烈',
      },
    ],
    probability: 0.44,
    unique: true,
    conditions: [hasCompanyCondition, notSoldCondition],
    requireEvents: ['entrepreneur_015'],
  },
  {
    id: 'entrepreneur_030',
    stage: 'entrepreneur',
    type: 'neutral',
    title: '创始人的生活账本',
    description: '凌晨的办公室、错过的家宴、伴侣逐渐沉默的眼神、孩子发来的“你什么时候回家”。你曾以为创业只是拿时间换未来，后来才发现，它也在一点点拿走你和生活的关系。哪怕公司已经卖掉，或仍在战斗，那个问题还是会回来：你到底是为了活成什么样才开始这一切的？',
    choices: [
      {
        id: 'entrepreneur_030_balance',
        text: '给自己留出家庭和休息时间，哪怕增长慢一点',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 4 },
            { attribute: 'constitution', change: 3 },
          ],
          resourceEffects: [
            { resource: 'energy', change: 12 },
            { resource: 'money', change: -5000000 },
          ],
        },
        preview: '你会少赚一些，但也许终于重新像个活人',
      },
      {
        id: 'entrepreneur_030_allwork',
        text: '再拼几年，等功成名就以后再谈生活',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'constitution', change: -6 },
          ],
          resourceEffects: [
            { resource: 'money', change: 25000000 },
            { resource: 'energy', change: -15 },
          ],
        },
        preview: '数字会更漂亮，但你的人生也会更单薄',
      },
      {
        id: 'entrepreneur_030_stepback',
        text: '逐步培养接班团队，让公司不再靠你一个人燃烧',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 3 },
          ],
          resourceEffects: [
            { resource: 'connections', change: 8 },
            { resource: 'energy', change: 8 },
          ],
        },
        preview: '这是成年创业者的答案：不是更拼，而是更可持续',
      },
    ],
    probability: 0.64,
    unique: true,
    conditions: [hasCompanyCondition],
  },
]
