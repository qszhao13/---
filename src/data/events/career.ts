import type { GameEvent } from '../../types/game'

export const careerEvents: GameEvent[] = [
  // 面试求职
  {
    id: 'career_first_interview',
    stage: 'career',
    type: 'neutral',
    title: '第一次正式面试',
    description: 'HR问："你的缺点是什么？" 你想说"懒"，但说出口的是"有时候太追求完美"。面试官扯了扯嘴角，你不知道那是认可还是嘲讽。',
    choices: [
      {
        id: 'nail_interview',
        text: '发挥出色，自信应对所有问题',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 2 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'money', change: 15000 }] },
        preview: '拿到offer，薪资还不错',
      },
      {
        id: 'average_performance',
        text: '正常发挥，等待消息',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }], resourceEffects: [{ resource: 'money', change: 5000 }] },
        preview: '中规中矩，录取希望一般',
      },
      {
        id: 'bad_interview',
        text: '太紧张，搞砸了',
        effects: { attributeEffects: [{ attribute: 'charisma', change: -2 }, { attribute: 'mentality', change: -5 } ] },
        preview: '第一次面试失败很正常，下次更有经验',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    unique: true,
    minAge: 22,
    maxAge: 24,
  },

  // 入职第一天
  {
    id: 'career_first_day',
    stage: 'career',
    type: 'positive',
    title: '入职第一天',
    description: '工牌上印着你的名字，你第一次在打卡机上刷脸成功。同事给你倒了杯水，指了指你的工位——隔壁是个看起来很忙的中年人，一天说了不超过五句话，但给你指了三次不要坐错了别人的椅子。',
    choices: [
      {
        id: 'proactive_first_day',
        text: '主动和同事打招呼，建立关系',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 2 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'connections', change: 10 }] },
        preview: '人缘打好了，职场之路顺多了',
      },
      {
        id: 'observe_quietly',
        text: '先观察，少说多做',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: 1 }] },
        preview: '稳健的开始，了解公司文化再行动',
      },
    ],
    autoResolve: false,
    probability: 0.9,
    unique: true,
    minAge: 22,
    maxAge: 24,
  },

  // 加班996
  {
    id: 'career_overtime_996',
    stage: 'career',
    type: 'negative',
    title: '996是福报吗？',
    description: '领导在下午六点半发了一条消息："今晚把这个做完。" 你看了看窗外的夕阳，再看看面前堆成山的需求文档，感受到了什么叫社畜。',
    choices: [
      {
        id: 'accept_overtime',
        text: '加班吧，努力会被看到的',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 1 }, { attribute: 'constitution', change: -5 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: 5000 }, { resource: 'energy', change: -15 }] },
        preview: '钱到手了，但健康在流失',
      },
      {
        id: 'push_back',
        text: '委婉拒绝，说今天有事',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'constitution', change: 1 }, { attribute: 'luck', change: -3 }] },
        preview: '有底线，但领导可能记在心里',
      },
      {
        id: 'finish_efficiently',
        text: '高效完成，两小时搞定回家',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 2 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'energy', change: -5 }] },
        preview: '效率才是王道，让领导刮目相看',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    minAge: 22,
    maxAge: 45,
  },

  // 升职加薪
  {
    id: 'career_promotion',
    stage: 'career',
    type: 'positive',
    title: '升职机会来了',
    description: '年终考核，领导把你叫进办公室。"我们想提拔你做组长，薪资涨30%。" 你努力保持表情平静，实际上内心已经在放鞭炮了。',
    choices: [
      {
        id: 'accept_promotion',
        text: '接受！感谢领导信任',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'charisma', change: 1 }], resourceEffects: [{ resource: 'money', change: 30000 }, { resource: 'energy', change: -10 }] },
        preview: '更多责任，更多收入，职场上升',
      },
      {
        id: 'negotiate_more',
        text: '谢谢，但我希望涨幅能到50%',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'money', change: 45000 }] },
        preview: '不谈永远不涨，谈了说不定成了',
      },
      {
        id: 'decline_promotion',
        text: '婉拒，不想承担管理责任',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'ambition', change: -5 }], resourceEffects: [{ resource: 'energy', change: 10 }] },
        preview: '选择安逸，但职业发展可能停滞',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 24,
    maxAge: 45,
  },

  // 被裁员
  {
    id: 'career_layoff',
    stage: 'career',
    type: 'negative',
    title: '被裁了',
    description: 'HR把你叫进会议室，门关上之前，你看见同事们交换了一个了然的眼神。"公司战略调整，你的岗位……" 走出公司大门，阳光刺得你睁不开眼。',
    choices: [
      {
        id: 'job_hunt_immediately',
        text: '立刻更新简历，疯狂投岗',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 2 }, { attribute: 'mentality', change: -3 }], resourceEffects: [{ resource: 'energy', change: -10 }] },
        preview: '不给自己喘息时间，快速上岸',
      },
      {
        id: 'take_a_break',
        text: '先休息一段时间，整理思路',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 2 }, { attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'money', change: -15000 }, { resource: 'energy', change: 15 }] },
        preview: '充电后再出发，或许找到更好的方向',
      },
      {
        id: 'start_side_hustle',
        text: '趁机做副业，试试自己单干',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'energy', change: -10 }] },
        preview: '危机中的机遇，也许是人生转折点',
      },
    ],
    autoResolve: false,
    probability: 0.25,
    minAge: 25,
    maxAge: 50,
  },

  // 跳槽
  {
    id: 'career_job_hopping',
    stage: 'career',
    type: 'neutral',
    title: '要不要跳槽？',
    description: '猎头打来电话，对方公司薪资涨幅40%，但要跳进一个完全陌生的行业。现在的公司稳定，领导还不错，只是涨薪慢得像树懒。',
    choices: [
      {
        id: 'take_the_jump',
        text: '跳！机会不等人',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 3 }, { attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'money', change: 40000 }, { resource: 'energy', change: -10 }] },
        preview: '高薪在手，但新环境需要重新适应',
      },
      {
        id: 'stay_current',
        text: '稳一稳，继续待着',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'luck', change: -2 }] },
        preview: '安全感有了，但错过了涨薪机会',
      },
      {
        id: 'negotiate_raise',
        text: '用offer去要求现公司涨薪',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'luck', change: 3 }], resourceEffects: [{ resource: 'money', change: 20000 }] },
        preview: '以退为进，这招有时候真管用',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 24,
    maxAge: 45,
  },

  // 副业
  {
    id: 'career_side_hustle',
    stage: 'career',
    type: 'neutral',
    title: '副业的诱惑',
    description: '同事小王靠做自媒体，月入已经快赶上本职工资了。你手里有技能，脑子里有想法，但每天上班已经精疲力竭，下班还要搞副业？',
    choices: [
      {
        id: 'start_side_business',
        text: '起步！先每天投入两小时',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'money', change: 10000 }, { resource: 'energy', change: -10 }] },
        preview: '副业慢慢起步，未来可期',
      },
      {
        id: 'invest_instead',
        text: '算了，把钱拿去投资更省事',
        effects: { attributeEffects: [{ attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'money', change: 5000 }] },
        preview: '钱生钱，但收益不稳定',
      },
      {
        id: 'focus_main_job',
        text: '专注本职，副业分心不值得',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'energy', change: 5 }] },
        preview: '专一胜在精，把主业做到极致',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    minAge: 24,
    maxAge: 45,
  },

  // 投资股票赚
  {
    id: 'career_stock_win',
    stage: 'career',
    type: 'positive',
    title: '股市大涨！',
    description: '你半年前随手买的一只股票，今天涨了80%。你盯着手机屏幕算了三遍，确认不是做梦。同事说要不要再加仓？',
    choices: [
      {
        id: 'take_profit',
        text: '落袋为安，先卖了',
        effects: { attributeEffects: [{ attribute: 'luck', change: 3 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'money', change: 40000 }] },
        preview: '到手的钱才是钱，明智的决定',
      },
      {
        id: 'hold_and_add',
        text: '继续持有，还能涨',
        effects: { attributeEffects: [{ attribute: 'luck', change: 1 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'money', change: 20000 }] },
        preview: '贪心有时有回报，有时被打脸',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    minAge: 24,
    maxAge: 55,
  },

  // 投资股票亏
  {
    id: 'career_stock_loss',
    stage: 'career',
    type: 'negative',
    title: '股市大跌！',
    description: '你把积蓄的一半投进去的股票，今天跌停了。屏幕上满屏绿色，你的心也跟着绿了。群里"股神"们集体沉默。',
    choices: [
      {
        id: 'cut_losses',
        text: '止损卖出，不再追加',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: -20000 }] },
        preview: '壮士断腕，及时止损才是理性',
      },
      {
        id: 'average_down',
        text: '越跌越买，摊低成本',
        effects: { attributeEffects: [{ attribute: 'luck', change: -3 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'money', change: -35000 }] },
        preview: '可能越陷越深，也可能反弹大赚',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 24,
    maxAge: 55,
  },

  // 买房
  {
    id: 'career_buy_house',
    stage: 'career',
    type: 'critical',
    title: '买房这件大事',
    description: '租金又涨了，父母催着买房。中介带你看了五套，每套看完都觉得价格刺穿心脏。银行算出来每月还贷七千多，是你月薪的一半还多。',
    choices: [
      {
        id: 'buy_house_loan',
        text: '咬牙买了，背上房贷',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: -80000 } ] },
        preview: '有家了，但每月还贷压力山大',
      },
      {
        id: 'keep_renting',
        text: '继续租房，灵活机动',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'energy', change: 5 }] },
        preview: '省下首付投资，但父母不太满意',
      },
      {
        id: 'buy_with_parents',
        text: '让父母支援首付，共同出资',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'money', change: -40000 }, { resource: 'connections', change: -5 }] },
        preview: '减少了压力，但欠了父母一份情',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 26,
    maxAge: 40,
  },

  // 结婚
  {
    id: 'career_marriage',
    stage: 'career',
    type: 'critical',
    title: '求婚！',
    description: '你们在一起三年了，父母都在催婚。你订了一个餐厅的包间，买了戒指，练了一百遍那句话……结果等到最后，你发现自己腿软，词全忘了，只能语无伦次地说："你……愿不愿意？"',
    choices: [
      {
        id: 'propose_success',
        text: '对方感动地说了"愿意"',
        effects: { specialFlag: 'married', attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 7 }], resourceEffects: [{ resource: 'money', change: -50000 }, { resource: 'connections', change: 10 }] },
        preview: '有人陪，人生路不孤单',
      },
      {
        id: 'postpone_marriage',
        text: '再等等，时机还不成熟',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -3 }, { attribute: 'luck', change: -2 }] },
        preview: '感情需要呵护，但拖久了有变数',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    minAge: 26,
    maxAge: 38,
    followUpEvents: [
      { choiceId: 'propose_success', eventId: 'chain_career_baby_decision', delayYears: [1, 3], probability: 0.8 },
    ],
  },

  // 生孩子
  {
    id: 'career_have_child',
    stage: 'career',
    type: 'critical',
    title: '为人父母',
    description: '妻子/你怀孕了。你看着B超上那个小小的影像，感受到了一种前所未有的责任感——一个新的生命，将要依赖你的一切。',
    choices: [
      {
        id: 'embrace_parenthood',
        text: '迎接！全力以赴当好父母',
        effects: { specialFlag: 'has_child', attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'money', change: -40000 }, { resource: 'energy', change: -15 }] },
        preview: '有了孩子，生活的意义又多了一层',
      },
      {
        id: 'delay_child',
        text: '再等几年，现在还没准备好',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -3 }] },
        preview: '两个人的小日子先过好',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    minAge: 27,
    maxAge: 40,
    conditions: [{ type: 'flag', target: 'married', operator: '==', value: 'true' }],
  },

  // 中年危机
  {
    id: 'career_midlife_crisis',
    stage: 'career',
    type: 'negative',
    title: '中年危机来了',
    description: '你突然开始觉得：十几年了，还是同一个岗位，同一条通勤路，同一个食堂菜。镜子里的人比五年前老了不止五岁，头发也少了一把。你开始想，这一生是不是就这样了？',
    choices: [
      {
        id: 'find_new_passion',
        text: '重拾年轻时的爱好，找回热情',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'ambition', change: 4 }, { attribute: 'charisma', change: 3 }] },
        preview: '生活需要仪式感，找回失落的自己',
      },
      {
        id: 'career_change',
        text: '辞职转行，重新开始',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'luck', change: 1 }, { attribute: 'mentality', change: -3 }], resourceEffects: [{ resource: 'money', change: -20000 } ] },
        preview: '人生不设限，四十岁重来也不晚',
      },
      {
        id: 'accept_mediocrity',
        text: '算了，平凡也是一种幸福',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: -8 }] },
        preview: '知足者常乐，活在当下',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    minAge: 35,
    maxAge: 48,
  },

  // 创业
  {
    id: 'career_startup',
    stage: 'career',
    type: 'critical',
    title: '创业的冲动',
    description: '做了五年打工人，你心里那团火越来越旺。手里有人脉，有经验，有一个你觉得很牛的商业点子。老婆/老公说"你疯了吗？"，而你的老朋友说"干吧，我投你"。',
    choices: [
      {
        id: 'full_startup',
        text: '辞职全力以赴创业',
        effects: { specialFlag: 'entrepreneur', attributeEffects: [{ attribute: 'ambition', change: 9 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'money', change: -50000 }, { resource: 'energy', change: -20 }] },
        preview: '破釜沉舟，成败在此一举',
      },
      {
        id: 'part_time_startup',
        text: '先副业试水，不辞职',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'energy', change: -10 }] },
        preview: '稳中求进，两手都要抓',
      },
      {
        id: 'give_up_startup',
        text: '算了，创业太险了',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'ambition', change: -5 }] },
        preview: '理性胜出，梦想先放一放',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 26,
    maxAge: 45,
    conditions: [{ type: 'attribute', target: 'ambition', operator: '>=', value: 60 }],
  },

  // 公司倒闭
  {
    id: 'career_company_bankrupt',
    stage: 'career',
    type: 'negative',
    title: '公司黄了',
    description: '老板把全体员工召集开会，说了三个字："资金链……" 后面的话被哽住了。大家面面相觑，HR开始发放离职手续表，几个老员工眼眶红了。',
    choices: [
      {
        id: 'quick_pivot',
        text: '立刻找下家，不给自己喘息',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'constitution', change: -3 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'energy', change: -10 }] },
        preview: '快速上岸，损失降到最低',
      },
      {
        id: 'take_time_reflect',
        text: '趁机思考职业方向',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'money', change: -20000 }] },
        preview: '危机是反思的最好时机',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    minAge: 24,
    maxAge: 50,
  },

  // 同事背刺
  {
    id: 'career_colleague_backstab',
    stage: 'career',
    type: 'negative',
    title: '被同事背刺',
    description: '你把项目思路告诉了同事小李，让他帮你把把关。两周后，你在领导面前看到了一份几乎一模一样的方案——作者写的是小李的名字。',
    choices: [
      {
        id: 'confront_colleague',
        text: '找他当面说清楚',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: -5 }] },
        preview: '直接对话，但关系肯定破裂',
      },
      {
        id: 'report_to_manager',
        text: '向领导反映实情',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 1 }, { attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'connections', change: -5 }] },
        preview: '讨回公道，但会被贴"告状"标签',
      },
      {
        id: 'learn_lesson',
        text: '忍了，记住这次教训',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -8 }] },
        preview: '吃了亏长了记性，以后小心行事',
      },
    ],
    autoResolve: false,
    probability: 0.25,
    minAge: 22,
    maxAge: 50,
  },

  // 考虑转行
  {
    id: 'career_consider_career_change',
    stage: 'career',
    type: 'neutral',
    title: '要不要转行？',
    description: '做了八年本行，你发现自己的激情已经所剩无几。另一个行业的朋友月薪是你的两倍，每天还说"好有意思"。你开始认真考虑，是不是该换条路走走了。',
    choices: [
      {
        id: 'systematic_transition',
        text: '系统学习新技能，有计划地转行',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 4 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'energy', change: -10 }] },
        preview: '稳扎稳打，风险可控',
      },
      {
        id: 'stay_deepen',
        text: '深耕本行，做行业专家',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'money', change: 15000 }] },
        preview: '术业有专攻，专家最值钱',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    minAge: 28,
    maxAge: 45,
  },

  // 买车
  {
    id: 'career_buy_car',
    stage: 'career',
    type: 'positive',
    title: '买车',
    description: '每天挤地铁实在累了，存款够了首付，你决定买辆车。4S店里销售员笑得像朵花，推荐了一辆"性价比极高"的车，价格比预算多了三万。',
    choices: [
      {
        id: 'buy_within_budget',
        text: '坚持预算，买合适的',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: -25000 }, { resource: 'energy', change: 5 }] },
        preview: '量力而行，舒适又理性',
      },
      {
        id: 'splurge_on_car',
        text: '多花点，买更好的',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: -45000 }] },
        preview: '开好车很爽，钱包薄了很多',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    minAge: 24,
    maxAge: 40,
  },

  // 旅行
  {
    id: 'career_travel',
    stage: 'career',
    type: 'positive',
    title: '说走就走的旅行',
    description: '年假到了，同事们纷纷晒出旅游照。你已经三年没有好好放过假了。这次，手机里存了五个目的地，机票等你来选。',
    choices: [
      {
        id: 'overseas_travel',
        text: '出国玩！难得的机会',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 7 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'money', change: -30000 }] },
        preview: '开阔眼界，充足了电',
      },
      {
        id: 'domestic_travel',
        text: '国内游，性价比高',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'money', change: -15000 }] },
        preview: '祖国大好河山，同样令人心旷神怡',
      },
      {
        id: 'stay_home',
        text: '在家躺着，哪儿都不去',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'constitution', change: 3 }], resourceEffects: [{ resource: 'energy', change: 15 }] },
        preview: '家是最好的休息地，充电完毕',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 24,
    maxAge: 55,
  },

  // 投资比特币
  {
    id: 'career_bitcoin_investment',
    stage: 'career',
    type: 'neutral',
    title: '比特币机会？',
    description: '群里老同学喊你一起买比特币，说今年能涨三倍。你研究了三个小时，越看越心动，但又越看越看不懂。',
    choices: [
      {
        id: 'invest_small',
        text: '小仓位进去，买点感受一下',
        effects: { attributeEffects: [{ attribute: 'luck', change: 3 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: 15000 }] },
        preview: '运气好就赚了，运气差就交了学费',
      },
      {
        id: 'go_all_in',
        text: '梭哈！大赌一把',
        effects: { attributeEffects: [{ attribute: 'luck', change: -5 }, { attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'money', change: -40000 }] },
        preview: '高风险高回报，大概率两极分化',
      },
      {
        id: 'skip_crypto',
        text: '不碰，听不懂的东西不买',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }] },
        preview: '理性投资，不懂不投是铁律',
      },
    ],
    autoResolve: false,
    probability: 0.25,
    minAge: 24,
    maxAge: 45,
  },

  // 开网店
  {
    id: 'career_online_store',
    stage: 'career',
    type: 'neutral',
    title: '开网店',
    description: '你发现自己做的手工/烘焙/设计朋友们都很喜欢，有人说开个店肯定卖得出去。注册一个淘宝/拼多多店，成本不高，但运营需要时间精力。',
    choices: [
      {
        id: 'open_store',
        text: '开干！试试水',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'money', change: 10000 }, { resource: 'energy', change: -10 }] },
        preview: '也许是个好的副业起点',
      },
      {
        id: 'too_much_effort',
        text: '算了，太费时间了',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'energy', change: 5 }] },
        preview: '省下精力做好本职工作',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    minAge: 24,
    maxAge: 45,
  },

  // 被骗
  {
    id: 'career_scammed',
    stage: 'career',
    type: 'negative',
    title: '上当受骗了',
    description: '"恭喜您被选为幸运用户，您的账户可提现38000元，只需先缴纳200元手续费……" 你一拍大腿，按照对方说的转了钱。然后，对方拉黑了你。',
    choices: [
      {
        id: 'report_to_police',
        text: '报警，尽量追回损失',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 1 }, { attribute: 'mentality', change: -3 }], resourceEffects: [{ resource: 'money', change: -5000 }] },
        preview: '追回概率不高，但至少尽力了',
      },
      {
        id: 'accept_loss',
        text: '认了，当花钱买教训',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: -10000 }] },
        preview: '吃一堑长一智，以后绝不再上当',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    minAge: 22,
    maxAge: 55,
  },

  // 升为管理层
  {
    id: 'career_become_manager',
    stage: 'career',
    type: 'positive',
    title: '晋升管理层',
    description: '部门总监把你叫进去说："我们准备提拔你做部门经理，管十个人。" 你心里清楚，这意味着更高的薪水，也意味着更多的夹板气——夹在员工和上级之间。',
    choices: [
      {
        id: 'accept_management',
        text: '接受，挑战新角色',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'ambition', change: 6 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'money', change: 35000 }, { resource: 'connections', change: 15 }, { resource: 'energy', change: -10 }] },
        preview: '团队领导，职场上升新台阶',
      },
      {
        id: 'prefer_individual',
        text: '谢谢，我更适合做技术/专家',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: -3 }], resourceEffects: [{ resource: 'money', change: 10000 }] },
        preview: '坚守专业，走技术专家路线',
      },
    ],
    autoResolve: false,
    probability: 0.25,
    minAge: 28,
    maxAge: 45,
  },

  // 健康体检发现问题
  {
    id: 'career_health_checkup',
    stage: 'career',
    type: 'negative',
    title: '体检出问题了',
    description: '年度体检报告出来，医生圈了三个指标，说："你这个年纪就这样了，要注意了。" 你看着那几个红色标注，忽然觉得身体不是自己的了。',
    choices: [
      {
        id: 'take_health_seriously',
        text: '认真对待，改变生活方式',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 6 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'energy', change: 10 }] },
        preview: '健康是最大的财富，亡羊补牢',
      },
      {
        id: 'ignore_health_issues',
        text: '忙，下次再说',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -8 }, { attribute: 'luck', change: -3 }] },
        preview: '小问题拖成大问题，追悔莫及',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    minAge: 30,
    maxAge: 55,
    followUpEvents: [
      { choiceId: 'ignore_health_issues', eventId: 'chain_career_health_crisis', delayYears: [2, 5], probability: 0.7 },
      { choiceId: 'take_health_seriously', eventId: 'chain_career_health_crisis', delayYears: [3, 6], probability: 0.3 },
    ],
  },

  // 学习新技能
  {
    id: 'career_learn_new_skill',
    stage: 'career',
    type: 'positive',
    title: '学习新技能',
    description: 'AI浪潮席卷而来，公司要求员工掌握新工具。你买了一门课，每天通勤路上学习。一个月后，同事惊讶地问："你什么时候学会这个的？"',
    choices: [
      {
        id: 'master_skill',
        text: '深入学习，成为部门专家',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 7 }, { attribute: 'ambition', change: 4 }], resourceEffects: [{ resource: 'money', change: 10000 }, { resource: 'energy', change: -8 }] },
        preview: '知识是永久的竞争优势',
      },
      {
        id: 'learn_basics',
        text: '了解基础，够用就行',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 } ] },
        preview: '勉强跟上时代，不落伍就好',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 24,
    maxAge: 55,
  },

  // 人脉饭局
  {
    id: 'career_networking_dinner',
    stage: 'career',
    type: 'neutral',
    title: '饭局应酬',
    description: '领导说带你去认识几个"重要的人"。饭局上推杯换盏，说了两小时话，你全程不知道到底在聊什么，但所有人都在点头微笑。回家的路上，你感觉口干舌燥。',
    choices: [
      {
        id: 'active_networking',
        text: '积极应酬，认真经营关系',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'connections', change: 15 }, { resource: 'energy', change: -10 }] },
        preview: '圈子打开了，机会也多了',
      },
      {
        id: 'just_show_up',
        text: '露个面，不喝酒早回家',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'connections', change: 5 }] },
        preview: '保全了身体，也基本完成了任务',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    minAge: 26,
    maxAge: 55,
  },

  // 离婚
  {
    id: 'career_divorce',
    stage: 'career',
    type: 'negative',
    title: '离婚',
    description: '你们已经冷战三个月了。昨晚，你们终于把那句压了很久的话说出来了。不是吵架，甚至很平静——"我们离吧。" 两个人都沉默了很久，然后都点了头。',
    choices: [
      {
        id: 'divorce_peacefully',
        text: '和平分手，好聚好散',
        effects: { specialFlag: 'divorced', attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'charisma', change: -3 }], resourceEffects: [{ resource: 'money', change: -30000 } ] },
        preview: '心碎，但保留了尊重和体面',
      },
      {
        id: 'try_again',
        text: '再努力一下，去婚姻咨询',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'money', change: -10000 }] },
        preview: '也许还有转机，也许是徒劳',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    minAge: 27,
    maxAge: 50,
    conditions: [{ type: 'flag', target: 'married', operator: '==', value: 'true' }],
  },

  // 借钱给朋友
  {
    id: 'career_lend_money',
    stage: 'career',
    type: 'neutral',
    title: '朋友借钱',
    description: '老朋友发消息说临时周转困难，借你两万，"下个月一定还"。你们认识十年了，但你知道上次借钱的八千到现在还没还。',
    choices: [
      {
        id: 'lend_money',
        text: '借吧，朋友有难不能袖手',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'money', change: -20000 }, { resource: 'connections', change: 5 }] },
        preview: '情义无价，但要做好打水漂的准备',
      },
      {
        id: 'decline_lending',
        text: '拒绝，钱的事最伤感情',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'charisma', change: -3 }], resourceEffects: [{ resource: 'connections', change: -5 }] },
        preview: '有原则，虽然可能伤了关系',
      },
      {
        id: 'lend_partial',
        text: '只借一半，说自己也不宽裕',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'connections', change: 3 }] },
        preview: '折中方案，两全其美',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 25,
    maxAge: 55,
  },

  // 父母生病
  {
    id: 'career_parents_sick',
    stage: 'career',
    type: 'negative',
    title: '父母病了',
    description: '妈妈打电话来，声音有点沙："我最近身体不太好，医生说要住院检查……" 你挂了电话，看了一眼手头的项目截止日——明天。',
    choices: [
      {
        id: 'rush_home',
        text: '立刻请假回家陪父母',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'money', change: -20000 }, { resource: 'energy', change: -10 } ] },
        preview: '工作可以等，父母不能等',
      },
      {
        id: 'hire_caregiver',
        text: '先远程安排，雇人照顾',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: -20000 }] },
        preview: '两头兼顾，但心里亏欠',
      },
      {
        id: 'delay_visit',
        text: '完成手头工作再回去',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'ambition', change: 1 }] },
        preview: '事业优先，但这段时间你会后悔',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 30,
    maxAge: 55,
  },

  // 财务自由
  {
    id: 'career_financial_freedom',
    stage: 'career',
    type: 'positive',
    title: '财务自由？',
    description: '存款、理财、股票、房产……你把账算了一遍，发现即使现在不工作，靠投资收益也能维持生活。你第一次感受到什么叫做"不必为生计担忧"。',
    choices: [
      {
        id: 'retire_early',
        text: '辞职！享受生活，提前退休',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 9 }, { attribute: 'constitution', change: 3 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'energy', change: 20 }] },
        preview: 'FIRE了！人生进入新阶段',
      },
      {
        id: 'continue_working',
        text: '继续工作，但只做喜欢的事',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: 6 }], resourceEffects: [{ resource: 'money', change: 20000 }] },
        preview: '财务自由给了你选择的权利',
      },
    ],
    autoResolve: false,
    probability: 0.1,
    minAge: 35,
    maxAge: 55,
    conditions: [{ type: 'resource', target: 'money', operator: '>=', value: 200000 }],
  },

  // 职场性骚扰/歧视
  {
    id: 'career_workplace_harassment',
    stage: 'career',
    type: 'negative',
    title: '职场不公',
    description: '领导当众说："女生就是不适合做这个，情绪化。" 或者，某同事的言语举止让你极度不适，但HR说"只是开玩笑"。你的拳头攥紧了。',
    choices: [
      {
        id: 'report_formally',
        text: '正式投诉，维护自己的权益',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'connections', change: -5 }] },
        preview: '勇敢发声，也许能改变环境',
      },
      {
        id: 'leave_toxic_environment',
        text: '辞职，眼不见心不烦',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'money', change: -10000 } ] },
        preview: '离开有毒环境，保护自己第一',
      },
      {
        id: 'endure_and_observe',
        text: '先忍着，搜集证据再说',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -8 }] },
        preview: '以退为进，做好准备再出手',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    minAge: 22,
    maxAge: 50,
  },

  // ========== 可重复中年日常事件（覆盖 40-59 岁事件空窗期）==========

  {
    id: 'career_midlife_fitness',
    stage: 'career',
    type: 'positive',
    title: '开始认真锻炼',
    description: '体检报告上的几个箭头刺激了你。你下载了运动 App，买了跑鞋，开始每天晨跑三公里。头两周像要命，第三周居然开始期待了。',
    choices: [
      {
        id: 'stick_to_routine',
        text: '坚持下去，习惯慢慢养成',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 3 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'energy', change: 5 }] },
      },
      {
        id: 'lose_motivation',
        text: '断断续续，三天打鱼两天晒网',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 1 }, { attribute: 'mentality', change: -2 }] },
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    minAge: 35,
    maxAge: 59,
  },

  {
    id: 'career_annual_physical',
    stage: 'career',
    type: 'neutral',
    title: '又到年度体检',
    description: '医院走廊排满了和你一样焦虑的中年人。拿到报告前的十分钟，你反复告诉自己"应该没事"，但手心还是出了汗。',
    choices: [
      {
        id: 'all_clear',
        text: '还好，指标大部分正常',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'money', change: -5000 }] },
      },
      {
        id: 'some_warnings',
        text: '几项偏高，医生让注意饮食',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -3 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: -10000 }] },
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    minAge: 38,
    maxAge: 59,
  },

  {
    id: 'career_weekend_family',
    stage: 'career',
    type: 'positive',
    title: '难得的周末家庭日',
    description: '这个周末没有加班，没有应酬。你和家人去了公园，吃了火锅，什么重要的事都没干，但这是你这个月最放松的一天。',
    choices: [
      {
        id: 'enjoy_family_time',
        text: '好好享受，把手机关了',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 1 }], resourceEffects: [{ resource: 'energy', change: 5 }, { resource: 'money', change: -5000 }] },
      },
      {
        id: 'still_checking_phone',
        text: '嘴上说休息，手机响了还是会看',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'energy', change: 2 }] },
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    minAge: 30,
    maxAge: 59,
  },

  {
    id: 'career_old_colleague_dinner',
    stage: 'career',
    type: 'neutral',
    title: '老同事约饭',
    description: '以前公司的同事突然发消息约你吃饭。你们聊了聊各自的近况，有人升了，有人转行了，有人创业失败又回来上班了。散场后你在出租车上发了一会儿呆。',
    choices: [
      {
        id: 'reconnect_network',
        text: '和几个人重新建立联系',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'connections', change: 8 }, { resource: 'money', change: -5000 }] },
      },
      {
        id: 'just_catch_up',
        text: '就是叙叙旧，散了各回各家',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: -3000 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 30,
    maxAge: 59,
  },

  {
    id: 'career_insomnia_stress',
    stage: 'career',
    type: 'negative',
    title: '凌晨三点还醒着',
    description: '上季度的 KPI 没完成，下季度的目标又加了码。你躺在床上，脑子像台关不掉的机器。翻了个身，看到伴侣/枕头旁边空荡荡的，叹了口气。',
    choices: [
      {
        id: 'get_up_and_work',
        text: '既然睡不着，起来干点活',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 1 }, { attribute: 'constitution', change: -3 }], resourceEffects: [{ resource: 'energy', change: -5 }] },
      },
      {
        id: 'try_to_relax',
        text: '听白噪音，逼自己放空',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'constitution', change: -2 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 30,
    maxAge: 59,
  },

  {
    id: 'career_reading_habit',
    stage: 'career',
    type: 'positive',
    title: '重拾阅读习惯',
    description: '通勤路上打开了一本朋友推荐的书，没想到一口气读了五十页。最近你发现，刷短视频越来越空虚，反而是看书能让你安静下来。',
    choices: [
      {
        id: 'read_regularly',
        text: '每天睡前读半小时，雷打不动',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 3 }] },
      },
      {
        id: 'read_occasionally',
        text: '有空就看，没空就算了',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: 1 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 30,
    maxAge: 59,
  },

  {
    id: 'career_parent_aging',
    stage: 'career',
    type: 'negative',
    title: '父母老了',
    description: '回家发现妈妈炒菜时手抖了一下，爸爸上楼梯越来越慢。他们嘴上说"没事"，你知道不是没事。你第一次意识到，自己正站在上有老下有小的中间地带。',
    choices: [
      {
        id: 'arrange_checkup',
        text: '带他们做一次全面体检',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: -3 }], resourceEffects: [{ resource: 'money', change: -10000 }] },
      },
      {
        id: 'call_more_often',
        text: '打电话更勤了，但还是没时间回去',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'connections', change: 3 }] },
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    minAge: 35,
    maxAge: 59,
  },

  {
    id: 'career_hobby_rediscovery',
    stage: 'career',
    type: 'positive',
    title: '找回年轻时的爱好',
    description: '搬家时翻出了落灰的吉他/画笔/篮球。你拿起来摸了摸，手上的记忆还在。下班后你偷偷练了一个小时，感觉自己活过来了一点。',
    choices: [
      {
        id: 'resume_hobby_seriously',
        text: '每周固定时间，认真捡回来',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 1 }], resourceEffects: [{ resource: 'energy', change: 3 }, { resource: 'money', change: -3000 }] },
      },
      {
        id: 'occasional_hobby',
        text: '偶尔玩玩，当解压',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 35,
    maxAge: 59,
  },

  {
    id: 'career_market_fluctuation',
    stage: 'career',
    type: 'neutral',
    title: '市场又波动了',
    description: '早上一看账户，理财又绿了。同事群里哀嚎一片，有人说要抄底，有人说要清仓。你算了算自己这几年的投资收益，苦笑了一下。',
    choices: [
      {
        id: 'stay_calm_hold',
        text: '不动，长期主义',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'money', change: 5000 }] },
      },
      {
        id: 'panic_adjust',
        text: '调整仓位，减少风险敞口',
        effects: { attributeEffects: [{ attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'money', change: -5000 }] },
      },
      {
        id: 'buy_the_dip',
        text: '加仓抄底，别人恐惧我贪婪',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 1 }, { attribute: 'luck', change: -2 }], resourceEffects: [{ resource: 'money', change: 10000 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 30,
    maxAge: 59,
  },

  {
    id: 'career_kid_school_event',
    stage: 'career',
    type: 'neutral',
    title: '孩子的家长会',
    description: '老师说要跟你"单独聊聊"。你坐在那张小椅子上，听着老师说孩子的表现，心跳莫名加速，感觉自己又变成了当年被叫家长的学生。',
    choices: [
      {
        id: 'engage_actively',
        text: '认真听取，回去跟孩子好好谈',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'connections', change: 3 }] },
      },
      {
        id: 'feel_overwhelmed',
        text: '焦虑，但不知道该怎么做',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -3 }], resourceEffects: [{ resource: 'energy', change: -3 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 30,
    maxAge: 55,
    conditions: [{ type: 'flag', target: 'has_child', operator: '==', value: 'true' }],
  },

  {
    id: 'career_industry_news',
    stage: 'career',
    type: 'neutral',
    title: '行业又变天了',
    description: '朋友圈被一条行业新闻刷屏。有人说是机会，有人说是危机，你翻了十几篇分析文章，结论是——谁也不知道。但你隐约感觉到，自己所在的位置正在被一种看不见的力量重塑。',
    choices: [
      {
        id: 'proactive_adapt',
        text: '主动学习新趋势，提前布局',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'energy', change: -3 }] },
      },
      {
        id: 'wait_and_see',
        text: '先观望，别急着做判断',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'intelligence', change: 1 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 30,
    maxAge: 59,
  },

  {
    id: 'career_back_pain',
    stage: 'career',
    type: 'negative',
    title: '腰疼又犯了',
    description: '站起来那一瞬间，腰像被什么东西扯了一下。你扶着桌子，脸上表情控制得很好，心里却在想：二十五岁的时候通宵都没事，现在坐久了就这样。',
    choices: [
      {
        id: 'see_doctor_back',
        text: '去看骨科，该治就治',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'money', change: -8000 }, { resource: 'energy', change: -2 }] },
      },
      {
        id: 'stretch_and_ignore',
        text: '贴个膏药，扭一扭接着干',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -2 }, { attribute: 'ambition', change: 1 }] },
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    minAge: 35,
    maxAge: 59,
  },
  {
    id: 'salary_year_end_bonus',
    stage: 'career',
    type: 'positive',
    title: '年终奖发了',
    description: '年底绩效评估结果出来，你拿了个A。HR通知你年终奖是三个月工资，同事们纷纷打听"你拿了多少"，你笑而不语。晚上回家路上，你打开银行App看了三遍余额，确认不是做梦。',
    choices: [
      {
        id: 'save_bonus',
        text: '存起来，理性消费',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'money', change: 30000 }] },
      },
      {
        id: 'treat_yourself',
        text: '犒劳自己，买个大件',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: 10000 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 2,
    minAge: 24,
    maxAge: 55,
    conditions: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 50 }],
  },
  {
    id: 'salary_raise',
    stage: 'career',
    type: 'positive',
    title: '涨薪了',
    description: '主管找你谈话，说公司认可你的表现，决定给你调薪。虽然涨幅没有你期望的那么高，但看到工资条上的新数字，心情还是很好。你给爸妈转了一笔钱，没说原因。',
    choices: [
      {
        id: 'accept_raise',
        text: '继续努力',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'ambition', change: 1 }], salaryMultiplier: 1.2 },
      },
    ],
    autoResolve: true,
    probability: 0.35,
    repeatable: true,
    cooldown: 3,
    minAge: 25,
    maxAge: 50,
    conditions: [{ type: 'attribute', target: 'ambition', operator: '>=', value: 45 }],
  },
  {
    id: 'salary_headhunted',
    stage: 'career',
    type: 'positive',
    title: '猎头找上门',
    description: '一个猎头在LinkedIn上联系你，说有一家公司对你的背景非常感兴趣，薪资比你现在高40%，还有期权。你纠结了好几天——跳还是不跳？',
    choices: [
      {
        id: 'jump',
        text: '跳槽，拥抱新机会',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -3 }], salaryMultiplier: 1.4 },
      },
      {
        id: 'stay',
        text: '留下来，稳定最重要',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }], salaryMultiplier: 1.1 },
      },
    ],
    autoResolve: false,
    probability: 0.3,
    repeatable: true,
    cooldown: 5,
    minAge: 27,
    maxAge: 45,
    conditions: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 55 }],
  },
  {
    id: 'salary_layoff',
    stage: 'career',
    type: 'negative',
    title: '裁员了',
    description: '公司宣布"组织架构调整"，你的部门被整体裁撤。HR面谈时表情比你还难看，赔偿倒是给了N+1。你抱着纸箱走出写字楼，站在门口愣了五分钟，然后打开招聘App——生活还得继续。',
    choices: [
      {
        id: 'find_new_job',
        text: '赶紧投简历找下家',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 1 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: 50000 }], salaryMultiplier: 0.8 },
      },
      {
        id: 'take_a_break',
        text: '先休息一阵，想想人生',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'money', change: 50000 }, { resource: 'energy', change: 15 }], salaryChange: -999999 },
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    minAge: 28,
    maxAge: 50,
  },
]
