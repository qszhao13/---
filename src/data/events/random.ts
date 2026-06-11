import type { GameEvent } from '../../types/game'

export const randomEvents: GameEvent[] = [
  // 彩票中奖
  {
    id: 'random_lottery_win',
    stage: ['university', 'graduate', 'career', 'elder'],
    type: 'positive',
    title: '中彩票了！',
    description: '你随手买的彩票，刮开来发现中了500元。然后你犹豫了：再买一张？',
    choices: [
      {
        id: 'pocket_winnings',
        text: '收好，小赚一笔',
        effects: { attributeEffects: [{ attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'money', change: 15000 }] },
        preview: '量力而行，落袋为安',
      },
      {
        id: 'buy_more',
        text: '再买一张，继续试运气',
        effects: { attributeEffects: [{ attribute: 'luck', change: -3 }], resourceEffects: [{ resource: 'money', change: 5000 }] },
        preview: '赌性大发，小赚可能变小亏',
      },
    ],
    autoResolve: false,
    probability: 0.08,
    repeatable: true,
  },

  // 路上捡到钱
  {
    id: 'random_found_money',
    stage: ['university', 'graduate', 'phd', 'career', 'elder'],
    type: 'positive',
    title: '路上捡到钱！',
    description: '你在路上发现了一个鼓鼓的钱包，里面有现金两百元，还有一张身份证。',
    choices: [
      {
        id: 'return_wallet',
        text: '联系失主，归还钱包',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 2 }, { attribute: 'mentality', change: 2 }, { attribute: 'luck', change: 1 }] },
        preview: '好人有好报，失主感激不尽',
      },
      {
        id: 'keep_money',
        text: '留下钱，丢了证件',
        effects: { attributeEffects: [{ attribute: 'luck', change: -5 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: 10000 }] },
        preview: '钱到手了，但心里过不去这道坎',
      },
      {
        id: 'turn_in_police',
        text: '上交警察局',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: 1 } ] },
        preview: '做了应该做的事，问心无愧',
      },
    ],
    autoResolve: false,
    probability: 0.1,
  },

  // 被偷钱包
  {
    id: 'random_pickpocket',
    stage: ['university', 'graduate', 'phd', 'career', 'elder'],
    type: 'negative',
    title: '钱包被偷了！',
    description: '地铁上人挤人，下车时才发现口袋空了。钱包里有现金、银行卡，还有不知道有没有用的票据。你看了一眼周围的人，已经分辨不出谁是谁了。',
    choices: [
      {
        id: 'report_and_cancel',
        text: '立刻报警，挂失银行卡',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: -3 }], resourceEffects: [{ resource: 'money', change: -10000 }] },
        preview: '损失降到最小，做了该做的',
      },
      {
        id: 'accept_loss',
        text: '认了，以后多加小心',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: -15000 }] },
        preview: '吃一堑长一智',
      },
    ],
    autoResolve: false,
    probability: 0.12,
    repeatable: true,
  },

  // 自然灾害
  {
    id: 'random_natural_disaster',
    stage: ['career', 'elder', 'graduate', 'phd'],
    type: 'negative',
    title: '自然灾害',
    description: '地震/洪水/台风来袭。你所在的城市拉响了警报，新闻不断滚动更新灾情。政府要求低洼地区居民疏散，你的家在受影响区域。',
    choices: [
      {
        id: 'evacuate_immediately',
        text: '立刻疏散，服从指挥',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 1 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'energy', change: -5 }] },
        preview: '人身安全第一，损失可以再弥补',
      },
      {
        id: 'stay_and_protect',
        text: '留守保护财物',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -5 }, { attribute: 'luck', change: -3 }], resourceEffects: [{ resource: 'money', change: -20000 }, { resource: 'energy', change: -10 }], deathRisk: 0.02 },
        preview: '冒险留守，财物可能守住，人可能受伤',
      },
      {
        id: 'help_neighbors',
        text: '帮助邻居一起撤离',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'constitution', change: -3 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'connections', change: 10 }] },
        preview: '舍己为人，危难时彰显品格',
      },
    ],
    autoResolve: false,
    probability: 0.05,
  },

  // 目睹车祸
  {
    id: 'random_witness_accident',
    stage: ['university', 'graduate', 'phd', 'career', 'elder'],
    type: 'negative',
    title: '目睹车祸',
    description: '你走在路上，突然一声巨响，一辆车追尾了另一辆。两辆车都停了，其中一辆里有人在动，另一辆没动静。周围有人已经拿出了手机。',
    choices: [
      {
        id: 'call_emergency_help',
        text: '拨打120和110，组织救援',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 2 }, { attribute: 'mentality', change: -3 }] },
        preview: '关键时刻没有退缩，负起了责任',
      },
      {
        id: 'just_pass_by',
        text: '事不关己，绕道走开',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'luck', change: -2 }] },
        preview: '内心的谴责会让你久久不安',
      },
    ],
    autoResolve: false,
    probability: 0.08,
  },

  // 遇到名人
  {
    id: 'random_meet_celebrity',
    stage: ['university', 'career', 'elder'],
    type: 'positive',
    title: '偶遇名人！',
    description: '你在咖啡馆里，居然看见了一个大名鼎鼎的人——可能是演员、运动员，或者某个行业大佬。他们就坐在你斜对面，看起来状态很轻松。',
    choices: [
      {
        id: 'approach_politely',
        text: '礼貌打个招呼，请求合影',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 2 }, { attribute: 'luck', change: 1 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'connections', change: 8 }] },
        preview: '对方很友善，还聊了几句，这一天值了',
      },
      {
        id: 'respect_privacy',
        text: '远远欣赏，尊重对方隐私',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: 1 }] },
        preview: '留下了美好的记忆，也给了对方空间',
      },
      {
        id: 'take_secret_photos',
        text: '偷偷拍照发朋友圈',
        effects: { attributeEffects: [{ attribute: 'luck', change: -3 }, { attribute: 'charisma', change: -3 }] },
        preview: '发圈引来羡慕，但不太道德',
      },
    ],
    autoResolve: false,
    probability: 0.06,
    followUpEvents: [
      { choiceId: 'approach_politely', eventId: 'chain_mentor_opportunity', delayYears: [1, 3], probability: 0.4 },
    ],
  },

  // 宠物死亡
  {
    id: 'random_pet_death',
    stage: ['university', 'career', 'elder'],
    type: 'negative',
    title: '宠物去世了',
    description: '你养了七年的狗/猫，今天早上没有像往常一样来蹭你的脚。它走了，静静地，就在床角的老地方。你蹲下来抱了它很久。',
    choices: [
      {
        id: 'grieve_and_remember',
        text: '好好告别，保存它的照片',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'charisma', change: 1 }] },
        preview: '悲痛是爱过的证明',
      },
      {
        id: 'adopt_new_pet',
        text: '一段时间后，领养了新宠物',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'charisma', change: 1 }], resourceEffects: [{ resource: 'money', change: -10000 } ] },
        preview: '新的生命带来新的温暖',
      },
    ],
    autoResolve: false,
    probability: 0.1,
  },

  // 搬家
  {
    id: 'random_moving',
    stage: ['university', 'career', 'elder'],
    type: 'neutral',
    title: '搬家',
    description: '你又要搬家了。装箱的时候翻出了各种各样的旧东西：大学时的日记本、第一份工作的工牌、送你礼物的人送的小玩意儿……',
    choices: [
      {
        id: 'keep_memories',
        text: '保留所有有意义的东西',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 2 }, { attribute: 'charisma', change: 1 }] },
        preview: '每件旧物都是人生的一个章节',
      },
      {
        id: 'declutter',
        text: '断舍离，只留必要的东西',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'energy', change: 5 }] },
        preview: '轻装上阵，开始新的生活',
      },
    ],
    autoResolve: false,
    probability: 0.2,
  },

  // 旅行中迷路
  {
    id: 'random_lost_traveling',
    stage: ['university', 'graduate', 'career', 'elder'],
    type: 'negative',
    title: '旅行迷路了！',
    description: '手机没电，语言不通，地图完全看不懂。你站在一个陌生的地方，不知道方向。太阳快下山了。',
    choices: [
      {
        id: 'ask_locals',
        text: '借路人的手机，找到了方向',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 2 }, { attribute: 'luck', change: 1 }] },
        preview: '人心向善，陌生人帮了大忙',
      },
      {
        id: 'explore_unplanned',
        text: '索性随便走走，意外发现了好地方',
        effects: { attributeEffects: [{ attribute: 'luck', change: 1 }, { attribute: 'mentality', change: 2 }, { attribute: 'intelligence', change: 1 }] },
        preview: '迷路有时是最好的旅行',
      },
      {
        id: 'panic_and_wait',
        text: '原地等待，希望有人来帮忙',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'luck', change: 1 }] },
        preview: '等了很久，总算等到了帮助',
      },
    ],
    autoResolve: false,
    probability: 0.1,
  },

  // 食物中毒
  {
    id: 'random_food_poisoning',
    stage: ['university', 'graduate', 'phd', 'career', 'elder'],
    type: 'negative',
    title: '食物中毒',
    description: '那家路边摊的卤味看起来很诱人，结果当晚就开始腹痛难忍。整整一个晚上，你和厕所形影不离。',
    choices: [
      {
        id: 'go_to_hospital',
        text: '立刻去医院',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -3 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: -10000 }] },
        preview: '及时治疗，恢复快',
      },
      {
        id: 'tough_it_out',
        text: '扛过去，多喝水',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -5 }, { attribute: 'mentality', change: -3 }] },
        preview: '熬过去了，但多遭了几个小时的罪',
      },
    ],
    autoResolve: false,
    probability: 0.12,
    repeatable: true,
  },

  // 家人突然来访
  {
    id: 'random_family_visit',
    stage: ['university', 'career'],
    type: 'neutral',
    title: '家人突然来访',
    description: '爸妈/亲戚突然打来电话："我们在你楼下了！" 你看了看家里一片狼藉，又看了看自己的睡衣，感受到了什么叫做"惊喜"。',
    choices: [
      {
        id: 'welcome_warmly',
        text: '赶紧收拾，热情迎接',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 2 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'money', change: -15000 }, { resource: 'connections', change: 5 }] },
        preview: '家人见面，其乐融融',
      },
      {
        id: 'politely_shorten',
        text: '说有事，快速打发走',
        effects: { attributeEffects: [{ attribute: 'charisma', change: -3 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'connections', change: -5 }] },
        preview: '保住了隐私，但家人有点失望',
      },
    ],
    autoResolve: false,
    probability: 0.2,
  },

  // 被网络诈骗
  {
    id: 'random_online_scam',
    stage: ['career', 'elder', 'graduate'],
    type: 'negative',
    title: '网络诈骗',
    description: '"您的快递需要理赔，请点击以下链接填写退款信息……" 你犹豫了一下，但还是点了进去，填写了银行卡号……五分钟后，短信提示：您的账户消费×××元。',
    choices: [
      {
        id: 'freeze_and_report',
        text: '立刻冻结账户，报警',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: -10000 }] },
        preview: '及时止损，损失最小',
      },
      {
        id: 'lost_money',
        text: '反应过来太晚，钱没了',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: -25000 }] },
        preview: '痛定思痛，这是最贵的一课',
      },
    ],
    autoResolve: false,
    probability: 0.1,
  },

  // 中了促销大奖
  {
    id: 'random_lucky_prize',
    stage: ['university', 'career', 'elder'],
    type: 'positive',
    title: '中奖了！',
    description: '超市搞活动，你随手扫了个二维码，结果真的抽到了一等奖——一台最新款手机。旁边的收银员说："做了三年收银员，第一次见人中一等奖。"',
    choices: [
      {
        id: 'keep_prize',
        text: '开心领走，自己用',
        effects: { attributeEffects: [{ attribute: 'luck', change: 2 }, { attribute: 'mentality', change: 2 }], resourceEffects: [{ resource: 'money', change: 10000 }] },
        preview: '今天运气爆棚，好兆头！',
      },
      {
        id: 'sell_prize',
        text: '卖掉，换成现金',
        effects: { attributeEffects: [{ attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'money', change: 15000 }] },
        preview: '实用主义，现金最香',
      },
    ],
    autoResolve: false,
    probability: 0.07,
  },

  // 做了一个预言梦
  {
    id: 'random_prophetic_dream',
    stage: ['university', 'graduate', 'phd', 'career', 'elder'],
    type: 'neutral',
    title: '奇怪的预言梦',
    description: '你做了一个极其清晰的梦：梦里你在一个你从未去过的地方，发生了一件重要的事。醒来后，那种感觉久久不散，你甚至把它记了下来。',
    choices: [
      {
        id: 'take_dream_seriously',
        text: '认真对待，按梦的暗示行动',
        effects: { attributeEffects: [{ attribute: 'luck', change: 2 }, { attribute: 'mentality', change: 1 }] },
        preview: '直觉有时候是最好的指南针',
      },
      {
        id: 'laugh_it_off',
        text: '一笑而过，梦而已',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }] },
        preview: '理性占上风，生活按原计划进行',
      },
    ],
    autoResolve: false,
    probability: 0.08,
  },

  // 路见不平
  {
    id: 'random_injustice',
    stage: ['university', 'graduate', 'career', 'elder'],
    type: 'neutral',
    title: '路见不平',
    description: '你看到一个年轻人抢了一位老人的包，正在逃跑。老人摔倒在地，周围的人犹豫着，没有人追上去。',
    choices: [
      {
        id: 'chase_thief',
        text: '追上去！',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 1 }, { attribute: 'charisma', change: 3 }, { attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'connections', change: 10 }], deathRisk: 0.01 },
        preview: '见义勇为，大快人心',
      },
      {
        id: 'call_police',
        text: '立刻拨打110，记下特征',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'charisma', change: 1 }] },
        preview: '理性处置，也是正确的做法',
      },
      {
        id: 'walk_away',
        text: '事不关己，快速走开',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'luck', change: -3 }] },
        preview: '良心不安会困扰你很久',
      },
    ],
    autoResolve: false,
    probability: 0.1,
  },

  // 被表白
  {
    id: 'random_confessed_to',
    stage: ['university', 'graduate', 'career'],
    type: 'positive',
    title: '被表白了！',
    description: '你认识不久的一个人，突然发来了消息："我喜欢你，我知道可能有点突然，但我忍不住想说。"你看着这条消息，愣了一会儿。',
    choices: [
      {
        id: 'accept_confession',
        text: '认真考虑一下，接受了',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: 2 }], resourceEffects: [{ resource: 'money', change: -8000 } ] },
        preview: '感情的事，勇敢尝试才有答案',
      },
      {
        id: 'decline_gently',
        text: '委婉拒绝，感谢对方的勇气',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: 1 }] },
        preview: '诚实是最大的尊重',
      },
    ],
    autoResolve: false,
    probability: 0.15,
  },

  // 交通事故
  {
    id: 'random_traffic_accident',
    stage: ['university', 'career', 'elder', 'graduate', 'phd'],
    type: 'negative',
    title: '交通意外',
    description: '一辆车闯了红灯，就在你面前，一声刺耳的刹车声。你的心跳停了半拍，等烟尘散去，你不确定自己到底发生了什么。',
    choices: [
      {
        id: 'minor_injuries',
        text: '受了轻伤，去医院检查',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -5 }, { attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'money', change: -15000 } ], deathRisk: 0.0 },
        preview: '幸运地只是轻伤，算是不幸中的万幸',
      },
      {
        id: 'near_miss',
        text: '惊险躲过，有惊无险',
        effects: { attributeEffects: [{ attribute: 'luck', change: 2 }, { attribute: 'mentality', change: -3 } ] },
        preview: '老天保佑，捡回一条命',
      },
    ],
    autoResolve: false,
    probability: 0.08,
    conditions: [{ type: 'attribute', target: 'luck', operator: '<', value: 70 }],
  },

  // 重病
  {
    id: 'random_serious_illness',
    stage: ['career', 'elder'],
    type: 'negative',
    title: '重病来袭',
    description: '体检结果出来，医生神情严肃。"你这个情况需要住院治疗，我们要进一步确认……" 你坐在诊室外的椅子上，窗外的阳光依然明媚，但你感觉一切都变了。',
    choices: [
      {
        id: 'fight_illness',
        text: '积极治疗，绝不放弃',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 1 }, { attribute: 'mentality', change: 1 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'money', change: -50000 }, { resource: 'energy', change: -15 }], deathRisk: 0.05 },
        preview: '与病魔抗争，生命不息战斗不止',
      },
      {
        id: 'alternative_treatment',
        text: '中西医结合，试试各种方法',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'money', change: -30000 }], deathRisk: 0.08 },
        preview: '多管齐下，但效果因人而异',
      },
    ],
    autoResolve: false,
    probability: 0.08,
    minAge: 35,
  },

  // 家庭聚餐起争执
  {
    id: 'random_family_argument',
    stage: ['university', 'career', 'elder'],
    type: 'negative',
    title: '家庭聚餐变战场',
    description: '春节饭桌上，七大姑八大姨一起发问："什么时候结婚？""工资多少？""买房了吗？" 你的情绪慢慢积累，终于，表弟说了一句让你实在忍不住的话。',
    choices: [
      {
        id: 'explode_argue',
        text: '忍不了，当场说清楚',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'charisma', change: -3 }], resourceEffects: [{ resource: 'connections', change: -8 }] },
        preview: '一时爽快，但家里气氛冷了好一阵',
      },
      {
        id: 'change_subject',
        text: '岔开话题，低调处理',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: -3 }] },
        preview: '忍功一流，和为贵',
      },
      {
        id: 'leave_early',
        text: '借故离席，提前回家',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'connections', change: -3 }] },
        preview: '眼不见心不烦，但亲戚说你不合群',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    repeatable: true,
  },

  // 意外获得遗产
  {
    id: 'random_inheritance',
    stage: ['career', 'elder', 'graduate'],
    type: 'positive',
    title: '意外的遗产',
    description: '一个你几乎没有印象的远房亲戚过世了，律师联系你，说你是遗产继承人之一，金额……不小。',
    choices: [
      {
        id: 'accept_inheritance',
        text: '接受！感谢天上掉馅饼',
        effects: { attributeEffects: [{ attribute: 'luck', change: 3 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'money', change: 60000 }] },
        preview: '意外之财，但要处理好税务和法律问题',
      },
      {
        id: 'donate_inheritance',
        text: '捐给慈善机构',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }, { attribute: 'luck', change: 1 }] },
        preview: '大爱，这笔钱去到了更需要它的地方',
      },
    ],
    autoResolve: false,
    probability: 0.05,
  },

  // 朋友背叛
  {
    id: 'random_friend_betrayal',
    stage: ['university', 'career', 'graduate'],
    type: 'negative',
    title: '朋友背叛',
    description: '你把最深的秘密告诉了最信任的朋友，没想到有一天，那个秘密以扭曲的形式，出现在了所有认识你的人的耳朵里。那个人，你以为会是一辈子的朋友。',
    choices: [
      {
        id: 'confront_friend',
        text: '找他/她当面对质',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: -8 }], resourceEffects: [{ resource: 'connections', change: -10 }] },
        preview: '撕破脸皮，说清楚，但友情到头了',
      },
      {
        id: 'cut_ties_silently',
        text: '默默拉黑，从此消失',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'intelligence', change: 1 } ] },
        preview: '无声的了结，省去口舌，但心里的疤不会消',
      },
      {
        id: 'forgive_and_distance',
        text: '原谅，但保持距离',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'charisma', change: 1 } ] },
        preview: '宽容是给自己的礼物',
      },
    ],
    autoResolve: false,
    probability: 0.12,
  },
]
