import type { GameEvent } from '../../types/game'

export const chainEvents: GameEvent[] = [
  // ================================================================
  // 事件链 1：学业路线（奥数 → 数学竞赛 → 高中数学之星 → 大学深造 → 职场）
  // ================================================================

  // 链1节点2：初中数学天赋显现
  {
    id: 'chain_middle_math_talent',
    stage: 'middle',
    type: 'positive',
    title: '数学天赋崭露头角',
    description: '小学几年的奥数训练没有白费。初中数学课上，你发现很多同学觉得困难的题目对你来说轻而易举。数学老师开始特别关注你，推荐你参加市级数学竞赛。',
    choices: [
      {
        id: 'chain_math_talent_compete',
        text: '全力备战数学竞赛',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }], resourceEffects: [{ resource: 'energy', change: -10 }] },
      },
      {
        id: 'chain_math_talent_balanced',
        text: '参加竞赛但不影响其他科目',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 2 }, { attribute: 'mentality', change: 1 }] },
      },
    ],
    requireEvents: ['primary_extra_class_choice'],
    probability: 1.0,
    minAge: 13,
    maxAge: 14,
    followUpEvents: [
      { choiceId: 'chain_math_talent_compete', eventId: 'chain_high_math_star', delayYears: [2, 3], probability: 0.85 },
      { choiceId: 'chain_math_talent_balanced', eventId: 'chain_high_math_star', delayYears: [2, 3], probability: 0.6 },
    ],
  },

  // 链1节点3：高中数学之星
  {
    id: 'chain_high_math_star',
    stage: 'high',
    type: 'positive',
    title: '竞赛圈里的新星',
    description: '你在省级数学竞赛中取得了优异成绩，学校和老师们都对你寄予厚望。清华北大的自主招生名额在向你招手，但这意味着你需要把几乎所有精力都投入数学。',
    choices: [
      {
        id: 'chain_math_star_all_in',
        text: '孤注一掷冲击国赛保送',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 7 }, { attribute: 'mentality', change: -8 }, { attribute: 'ambition', change: 6 }] },
      },
      {
        id: 'chain_math_star_safe',
        text: '拿到省奖加分，继续正常高考',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 3 }] },
      },
    ],
    requireEvents: ['chain_middle_math_talent'],
    probability: 1.0,
    minAge: 16,
    maxAge: 17,
    followUpEvents: [
      { choiceId: 'chain_math_star_all_in', eventId: 'chain_uni_math_prodigy', delayYears: [1, 2], probability: 0.8 },
      { choiceId: 'chain_math_star_safe', eventId: 'chain_uni_stem_path', delayYears: [1, 2], probability: 0.7 },
    ],
  },

  // 链1节点4a：大学数学天才
  {
    id: 'chain_uni_math_prodigy',
    stage: 'university',
    type: 'positive',
    title: '数院传说',
    description: '你成了数学系的传奇人物。大二就旁听研究生课程，教授们争相拉你进课题组。但学术象牙塔之外，你的社交生活几乎为零。',
    choices: [
      {
        id: 'chain_math_prodigy_academic',
        text: '继续深耕学术，目标读博',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'charisma', change: -5 }], specialFlag: 'math_genius' },
      },
      {
        id: 'chain_math_prodigy_industry',
        text: '转计算机/量化金融，学以致用',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 4 }], resourceEffects: [{ resource: 'money', change: 20000 }] },
      },
    ],
    requireEvents: ['chain_high_math_star'],
    probability: 1.0,
    minAge: 19,
    maxAge: 21,
    followUpEvents: [
      { choiceId: 'chain_math_prodigy_academic', eventId: 'chain_career_math_professor', delayYears: [5, 8], probability: 0.7 },
      { choiceId: 'chain_math_prodigy_industry', eventId: 'chain_career_quant', delayYears: [2, 4], probability: 0.8 },
    ],
  },

  // 链1节点4b：大学理工科路径
  {
    id: 'chain_uni_stem_path',
    stage: 'university',
    type: 'neutral',
    title: '理工科的扎实之路',
    description: '数学底子给了你巨大的优势。无论是编程、物理还是工程，你都能比别人更快地理解核心概念。导师评价你"思维清晰，逻辑严密"。',
    choices: [
      {
        id: 'chain_stem_research',
        text: '跟导师做科研项目',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'connections', change: 8 }] },
      },
      {
        id: 'chain_stem_intern',
        text: '去大厂实习，早点接触工业界',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'money', change: 15000 }] },
      },
    ],
    requireEvents: ['chain_high_math_star'],
    probability: 1.0,
    minAge: 19,
    maxAge: 21,
    followUpEvents: [
      { choiceId: 'chain_stem_research', eventId: 'chain_career_tech_lead', delayYears: [3, 5], probability: 0.7 },
      { choiceId: 'chain_stem_intern', eventId: 'chain_career_tech_lead', delayYears: [2, 4], probability: 0.8 },
    ],
  },

  // 链1终点：最年轻的教授
  {
    id: 'chain_career_math_professor',
    stage: 'career',
    type: 'positive',
    title: '最年轻的教授',
    description: '你发表的论文引起了学术界的关注，一所名牌大学向你发出了教职邀请。三十出头就成为副教授——小时候选的那个奥数班，竟然真的改变了你的一生。',
    choices: [
      { id: 'chain_prof_accept', text: '接受教职，投身学术', effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }], specialFlag: 'academic', resourceEffects: [{ resource: 'connections', change: 15 }] } },
      { id: 'chain_prof_startup', text: '拿着研究成果去创业', effects: { attributeEffects: [{ attribute: 'ambition', change: 6 }], specialFlag: 'entrepreneur', resourceEffects: [{ resource: 'money', change: -30000 }] } },
    ],
    requireEvents: ['chain_uni_math_prodigy'],
    probability: 1.0,
    minAge: 28,
    maxAge: 35,
  },

  // 链1终点：华尔街的数学家
  {
    id: 'chain_career_quant',
    stage: 'career',
    type: 'positive',
    title: '华尔街的数学家',
    description: '你进入了一家顶级量化基金公司。用数学模型预测市场，年薪百万只是起步。同事们叫你"模型之王"，但高压的工作环境让你夜夜失眠。',
    choices: [
      { id: 'chain_quant_stay', text: '继续干，早日财务自由', effects: { resourceEffects: [{ resource: 'money', change: 80000 }], attributeEffects: [{ attribute: 'mentality', change: -10 }] } },
      { id: 'chain_quant_leave', text: '赚够了就走，回归生活', effects: { resourceEffects: [{ resource: 'money', change: 40000 }], attributeEffects: [{ attribute: 'mentality', change: 4 }] } },
    ],
    requireEvents: ['chain_uni_math_prodigy'],
    probability: 1.0,
    minAge: 25,
    maxAge: 32,
  },

  // 链1终点：技术骨干
  {
    id: 'chain_career_tech_lead',
    stage: 'career',
    type: 'positive',
    title: '技术骨干',
    description: '扎实的理工科功底让你在技术岗位上如鱼得水。入职两年就成了团队的技术负责人，同事遇到难题都来找你。当年的数学训练，现在成了你最大的竞争力。',
    choices: [
      { id: 'chain_tech_manage', text: '转管理岗，带更大的团队', effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'money', change: 20000 }] } },
      { id: 'chain_tech_deep', text: '走技术专家路线，深耕技术', effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }], resourceEffects: [{ resource: 'money', change: 15000 }] } },
    ],
    requireEvents: ['chain_uni_stem_path'],
    probability: 1.0,
    minAge: 25,
    maxAge: 32,
  },

  // ================================================================
  // 事件链 2：恋爱线
  // ================================================================

  // 链2节点2a：异地恋的考验
  {
    id: 'chain_uni_long_distance',
    stage: 'university',
    type: 'neutral',
    title: '异地恋的考验',
    description: '你和高中的那个人去了不同的城市上大学。视频通话从每天变成每周，话题从甜蜜变成争吵——"你是不是不在乎我了？"这句话像一把钝刀，来回割着两个人。',
    choices: [
      {
        id: 'chain_long_distance_persist',
        text: '坚持下去，真爱经得起考验',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'charisma', change: 1 }] },
      },
      {
        id: 'chain_long_distance_break',
        text: '和平分手，各自前行',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'ambition', change: 3 }] },
      },
    ],
    requireEvents: ['high_romance_choice'],
    probability: 1.0,
    minAge: 18,
    maxAge: 20,
    followUpEvents: [
      { choiceId: 'chain_long_distance_persist', eventId: 'chain_career_marry_sweetheart', delayYears: [2, 4], probability: 0.75 },
      { choiceId: 'chain_long_distance_break', eventId: 'chain_career_new_start', delayYears: [1, 3], probability: 0.6 },
    ],
  },

  // 链2节点2b：大学偶遇前任
  {
    id: 'chain_uni_ex_encounter',
    stage: 'university',
    type: 'neutral',
    title: '大学偶遇前任',
    description: '社团联谊活动上，你一抬头看见了一个熟悉的面孔——高中时那个你选择放下的人。对方也愣住了，空气安静了三秒。四目相对的瞬间，心里那道以为愈合的伤口隐隐作痛。',
    choices: [
      {
        id: 'chain_ex_reconcile',
        text: '主动搭话，发现彼此都变了，又心动了',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }], specialFlag: 'reconciled_ex' },
      },
      {
        id: 'chain_ex_letgo',
        text: '微笑点头，各走各路',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'ambition', change: 1 }] },
      },
    ],
    requireEvents: ['high_romance_choice'],
    probability: 1.0,
    minAge: 19,
    maxAge: 21,
    followUpEvents: [
      { choiceId: 'chain_ex_reconcile', eventId: 'chain_career_remarry', delayYears: [3, 5], probability: 0.65 },
    ],
  },

  // 链2节点3a：和初恋结婚
  {
    id: 'chain_career_marry_sweetheart',
    stage: 'career',
    type: 'positive',
    title: '和初恋结婚',
    description: '从高中到现在，你们走过了异地、争吵、磨合，终于走到了一起。婚礼那天，你们的高中班主任也来了，感慨地说："当年我罚你们抄课文的时候，真没想到你们能走到这一步。"全场笑声中，你握紧了对方的手。',
    choices: [
      {
        id: 'chain_marry_sweet_simple',
        text: '简单婚礼，把钱留给生活',
        effects: { specialFlag: 'married', attributeEffects: [{ attribute: 'mentality', change: 6 }], resourceEffects: [{ resource: 'money', change: -20000 }] },
      },
      {
        id: 'chain_marry_sweet_grand',
        text: '办一场盛大的婚礼',
        effects: { specialFlag: 'married', attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'money', change: -80000 }, { resource: 'connections', change: 10 }] },
      },
    ],
    requireEvents: ['chain_uni_long_distance'],
    probability: 1.0,
    minAge: 24,
    maxAge: 30,
    followUpEvents: [
      { choiceId: '*', eventId: 'chain_career_married_life', delayYears: [2, 4], probability: 0.8 },
    ],
  },

  // 链2节点3b：新的感情
  {
    id: 'chain_career_new_start',
    stage: 'career',
    type: 'neutral',
    title: '新的感情',
    description: '一个偶然的机会，你认识了一个新的人。和高中那段青涩的恋爱不同，这一次你更成熟了，也更懂得什么是真正适合自己的人。对方温柔、体贴，让你重新相信了爱情。',
    choices: [
      {
        id: 'chain_new_start_accept',
        text: '接受这段感情，认真对待',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 3 }] },
      },
      {
        id: 'chain_new_start_alone',
        text: '享受单身，一个人也很好',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: 1 }] },
      },
    ],
    requireEvents: ['chain_uni_long_distance'],
    probability: 1.0,
    minAge: 24,
    maxAge: 32,
  },

  // 链2节点3c：兜兜转转又在一起
  {
    id: 'chain_career_remarry',
    stage: 'career',
    type: 'positive',
    title: '兜兜转转又在一起',
    description: '当年高中分手时的遗憾，在大学重逢后慢慢弥补。你们又相处了几年，这一次彼此都更成熟了。"这次不会再放手了。"你们在领证那天这样说。',
    choices: [
      {
        id: 'chain_remarry_cherish',
        text: '珍惜这来之不易的缘分',
        effects: { specialFlag: 'married', attributeEffects: [{ attribute: 'mentality', change: 7 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'money', change: -30000 }] },
      },
      {
        id: 'chain_remarry_repeat',
        text: '但老问题还是在，争吵又开始了',
        effects: { specialFlag: 'married', attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'charisma', change: -3 }] },
      },
    ],
    requireEvents: ['chain_uni_ex_encounter'],
    probability: 1.0,
    minAge: 26,
    maxAge: 33,
  },

  // 链2终点：婚后的柴米油盐
  {
    id: 'chain_career_married_life',
    stage: 'career',
    type: 'neutral',
    title: '婚后的柴米油盐',
    description: '婚礼的浪漫渐渐被日常取代。谁洗碗、谁带娃、谁的爸妈来住……每一件小事都可能成为导火索。但也有那些下班回家看到桌上热饭的瞬间，让你觉得一切都值了。',
    choices: [
      {
        id: 'chain_married_harmony',
        text: '互相包容，经营好这个家',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 1 }] },
      },
      {
        id: 'chain_married_conflict',
        text: '矛盾越积越多，经常冷战',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'ambition', change: 1 }] },
      },
    ],
    requireEvents: ['chain_career_marry_sweetheart'],
    probability: 1.0,
    minAge: 28,
    maxAge: 38,
  },

  // ================================================================
  // 事件链 3：体育天赋线
  // ================================================================

  // 链3节点2：初中体育特长生的邀请
  {
    id: 'chain_middle_sports_talent',
    stage: 'middle',
    type: 'positive',
    title: '体育特长生的邀请',
    description: '小学体育班的训练让你拥有了远超同龄人的体能。初中运动会上，你轻松打破了校记录，体育老师当场拉住你："考虑走体育特长生路线吗？市体校正在招人。"',
    choices: [
      {
        id: 'chain_sports_talent_accept',
        text: '接受邀请，开始专业训练',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 6 }, { attribute: 'intelligence', change: -5 }, { attribute: 'ambition', change: 3 }], specialFlag: 'sports_talent' },
      },
      {
        id: 'chain_sports_talent_hobby',
        text: '保持兴趣，但以学业为主',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 3 }, { attribute: 'mentality', change: 1 }] },
      },
    ],
    requireEvents: ['primary_extra_class_choice'],
    probability: 1.0,
    minAge: 13,
    maxAge: 14,
    followUpEvents: [
      { choiceId: 'chain_sports_talent_accept', eventId: 'chain_high_sports_career', delayYears: [2, 3], probability: 0.85 },
      { choiceId: 'chain_sports_talent_hobby', eventId: 'chain_career_sports_related', delayYears: [8, 12], probability: 0.5 },
    ],
  },

  // 链3节点3：高中体育生的抉择
  {
    id: 'chain_high_sports_career',
    stage: 'high',
    type: 'critical',
    title: '体育生的抉择',
    description: '你在省级青少年比赛中拿了名次，省队教练来学校考察了你两次。走职业运动员的路意味着放弃高考，把人生赌在竞技场上。教练说："你有天赋，但天赋只是入场券。"',
    choices: [
      {
        id: 'chain_sports_career_pro',
        text: '走职业路线，进入省队',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 9 }, { attribute: 'ambition', change: 6 }, { attribute: 'intelligence', change: -10 }], specialFlag: 'professional_athlete' },
      },
      {
        id: 'chain_sports_career_college',
        text: '用体育加分考大学，两条腿走路',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 3 }, { attribute: 'intelligence', change: 1 }, { attribute: 'ambition', change: 3 }] },
      },
    ],
    requireEvents: ['chain_middle_sports_talent'],
    probability: 1.0,
    minAge: 16,
    maxAge: 17,
    followUpEvents: [
      { choiceId: 'chain_sports_career_pro', eventId: 'chain_career_athlete', delayYears: [3, 6], probability: 0.8 },
      { choiceId: 'chain_sports_career_college', eventId: 'chain_career_sports_related', delayYears: [5, 8], probability: 0.7 },
    ],
  },

  // 链3终点a：职业运动员生涯
  {
    id: 'chain_career_athlete',
    stage: 'career',
    type: 'critical',
    title: '职业运动员生涯',
    description: '赛场上的聚光灯照在你身上，观众席的欢呼声震耳欲聋。你披上了国家队的战衣，但伤病也如影随形——左膝的老伤在每个雨天都隐隐作痛。教练说你还能再拼两年。',
    choices: [
      {
        id: 'chain_athlete_glory',
        text: '继续拼搏，冲击更高荣誉',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -8 }, { attribute: 'ambition', change: 6 }], specialFlag: 'famous', resourceEffects: [{ resource: 'money', change: 50000 }] },
      },
      {
        id: 'chain_athlete_retire',
        text: '见好就收，转型做教练',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'money', change: 20000 }] },
      },
    ],
    requireEvents: ['chain_high_sports_career'],
    probability: 1.0,
    minAge: 22,
    maxAge: 30,
  },

  // 链3终点b：体育行业从业者
  {
    id: 'chain_career_sports_related',
    stage: 'career',
    type: 'positive',
    title: '体育行业从业者',
    description: '虽然没有走职业运动员的路，但体育一直是你生活的一部分。你成了一名体育老师/健身教练/赛事运营，把对运动的热爱变成了谋生的方式。小学那个体育班的经历，原来一直在影响你。',
    choices: [
      { id: 'chain_sports_teach', text: '当体育老师，培养下一代', effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 4 }] } },
      { id: 'chain_sports_business', text: '开健身房/体育培训机构', effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }], specialFlag: 'entrepreneur', resourceEffects: [{ resource: 'money', change: -20000 }] } },
    ],
    requireEvents: ['primary_extra_class_choice'],
    probability: 1.0,
    minAge: 25,
    maxAge: 35,
  },

  // ================================================================
  // 事件链 4：艺术线
  // ================================================================

  // 链4节点2：初中艺术天赋被发现
  {
    id: 'chain_middle_art_talent',
    stage: 'middle',
    type: 'positive',
    title: '艺术天赋被发现',
    description: '你在学校的艺术节上惊艳了全场。美术老师说你的色彩感觉"是教不出来的天赋"，音乐老师则惊叹你的乐感。小学的兴趣班启蒙，终于在初中开花结果。',
    choices: [
      {
        id: 'chain_art_talent_pursue',
        text: '认真学艺术，准备走艺考路线',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'intelligence', change: -3 }], specialFlag: 'art_talent' },
      },
      {
        id: 'chain_art_talent_hobby',
        text: '当爱好就好，学业要紧',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 2 }, { attribute: 'mentality', change: 3 }] },
      },
    ],
    requireEvents: ['primary_extra_class_choice'],
    probability: 1.0,
    minAge: 13,
    maxAge: 14,
    followUpEvents: [
      { choiceId: 'chain_art_talent_pursue', eventId: 'chain_high_art_path', delayYears: [2, 3], probability: 0.85 },
      { choiceId: 'chain_art_talent_hobby', eventId: 'chain_career_artist', delayYears: [10, 15], probability: 0.3 },
    ],
  },

  // 链4节点3：走艺考还是文化课
  {
    id: 'chain_high_art_path',
    stage: 'high',
    type: 'critical',
    title: '走艺考还是文化课',
    description: '高二了，你面临一个关键选择：走艺考还是继续拼文化课？艺考的文化课分数线低很多，但集训费用不菲，而且将来就业面窄。爸妈意见不一，最终还是要你自己决定。',
    choices: [
      {
        id: 'chain_art_path_exam',
        text: '走艺考，追逐艺术梦想',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 7 }, { attribute: 'ambition', change: 4 }], specialFlag: 'art_student', resourceEffects: [{ resource: 'money', change: -300 }] },
      },
      {
        id: 'chain_art_path_culture',
        text: '放弃艺考，用文化课拼一把',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: -5 }] },
      },
    ],
    requireEvents: ['chain_middle_art_talent'],
    probability: 1.0,
    minAge: 16,
    maxAge: 17,
    followUpEvents: [
      { choiceId: 'chain_art_path_exam', eventId: 'chain_uni_art_student', delayYears: [1, 2], probability: 0.85 },
    ],
  },

  // 链4节点4：艺术院校生活
  {
    id: 'chain_uni_art_student',
    stage: 'university',
    type: 'positive',
    title: '艺术院校生活',
    description: '你进入了梦寐以求的艺术院校。这里的同学个个特立独行，老师鼓励你"打破规则"。你的作品在校展上引起了关注，一个画廊老板留了名片。但同时你也看到，很多学长学姐毕业后改了行。',
    choices: [
      {
        id: 'chain_art_student_create',
        text: '坚持创作，做独立艺术家',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'ambition', change: 6 }], resourceEffects: [{ resource: 'money', change: -15000 }] },
      },
      {
        id: 'chain_art_student_design',
        text: '学设计，走商业路线',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'money', change: 10000 }] },
      },
    ],
    requireEvents: ['chain_high_art_path'],
    probability: 1.0,
    minAge: 19,
    maxAge: 21,
    followUpEvents: [
      { choiceId: '*', eventId: 'chain_career_artist', delayYears: [2, 4], probability: 0.8 },
    ],
  },

  // 链4终点：艺术从业之路
  {
    id: 'chain_career_artist',
    stage: 'career',
    type: 'neutral',
    title: '艺术从业之路',
    description: '你走在艺术的路上——或许是设计师，或许是独立创作者，或许是美术老师。收入不算高，但每次完成一件作品时的满足感，是任何东西都替代不了的。小学那个兴趣班的选择，在冥冥中塑造了你的人生。',
    choices: [
      { id: 'chain_artist_independent', text: '坚持独立创作，等待被看见的那天', effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: -10000 }] } },
      { id: 'chain_artist_commercial', text: '转型商业设计，赚钱养艺术', effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: 25000 }] } },
      { id: 'chain_artist_teach', text: '开画室教学生，传递热爱', effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 4 }], specialFlag: 'entrepreneur' } },
    ],
    requireEvents: ['primary_extra_class_choice'],
    probability: 1.0,
    minAge: 25,
    maxAge: 35,
  },

  // ================================================================
  // 事件链 5：创业线
  // ================================================================

  // 链5节点2：第一次创业
  {
    id: 'chain_career_first_startup',
    stage: 'career',
    type: 'critical',
    title: '第一次创业',
    description: '大学时的那个创业梦想一直没有熄灭。你辞掉了工作，租了一间小办公室，拉了两个朋友入伙。启动资金是你这几年的全部积蓄加上家里借的钱。第一天坐在空荡荡的办公室里，你既兴奋又恐惧。',
    choices: [
      {
        id: 'chain_startup_aggressive',
        text: '快速扩张，烧钱抢市场',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: -8 }], resourceEffects: [{ resource: 'money', change: -40000 }, { resource: 'energy', change: -15 }] },
      },
      {
        id: 'chain_startup_steady',
        text: '稳扎稳打，先活下去再说',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'money', change: -20000 }] },
      },
    ],
    requireEvents: ['uni_startup_idea'],
    probability: 1.0,
    minAge: 24,
    maxAge: 32,
    followUpEvents: [
      { choiceId: 'chain_startup_aggressive', eventId: 'chain_career_startup_success', delayYears: [1, 3], probability: 0.4 },
      { choiceId: 'chain_startup_aggressive', eventId: 'chain_career_startup_fail', delayYears: [1, 2], probability: 0.5 },
      { choiceId: 'chain_startup_steady', eventId: 'chain_career_startup_success', delayYears: [2, 4], probability: 0.6 },
      { choiceId: 'chain_startup_steady', eventId: 'chain_career_startup_fail', delayYears: [2, 3], probability: 0.3 },
    ],
  },

  // 链5节点3a：公司站稳脚跟
  {
    id: 'chain_career_startup_success',
    stage: 'career',
    type: 'positive',
    title: '公司站稳脚跟',
    description: '经过无数个不眠之夜，你的公司终于盈利了。团队从3个人扩大到了30个人，产品有了稳定的用户群。投资人开始主动找上门来，你面临新的选择。',
    choices: [
      {
        id: 'chain_startup_expand',
        text: '接受投资，扩大规模',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 6 }], resourceEffects: [{ resource: 'money', change: 60000 }, { resource: 'connections', change: 15 }], specialFlag: 'famous' },
      },
      {
        id: 'chain_startup_sell',
        text: '卖掉公司，落袋为安',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 6 }], resourceEffects: [{ resource: 'money', change: 100000 }] },
      },
    ],
    requireEvents: ['chain_career_first_startup'],
    excludeEvents: ['chain_career_startup_fail'],
    probability: 1.0,
    minAge: 26,
    maxAge: 38,
  },

  // 链5节点3b：创业失败
  {
    id: 'chain_career_startup_fail',
    stage: 'career',
    type: 'negative',
    title: '创业失败的至暗时刻',
    description: '账上的钱烧完了，合伙人提出退出，最后几个员工的工资还是你刷信用卡发的。关上办公室的门那一刻，你站在空荡荡的走廊里，觉得天都塌了。大学时那个意气风发的自己，会不会觉得你很失败？',
    choices: [
      {
        id: 'chain_startup_fail_retry',
        text: '舔舐伤口，总结教训，准备东山再起',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -5 }, { attribute: 'intelligence', change: 3 }] },
      },
      {
        id: 'chain_startup_fail_job',
        text: '回去打工，先还债再说',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'ambition', change: -5 }], resourceEffects: [{ resource: 'money', change: 15000 }] },
      },
    ],
    requireEvents: ['chain_career_first_startup'],
    excludeEvents: ['chain_career_startup_success'],
    probability: 1.0,
    minAge: 26,
    maxAge: 35,
    followUpEvents: [
      { choiceId: 'chain_startup_fail_retry', eventId: 'chain_career_second_startup', delayYears: [2, 4], probability: 0.7 },
    ],
  },

  // 链5终点：二次创业
  {
    id: 'chain_career_second_startup',
    stage: 'career',
    type: 'positive',
    title: '二次创业',
    description: '失败过一次的人再创业，眼神都不一样了。这一次你更谨慎、更务实，也更清楚什么是自己真正擅长的。新公司小而精，没有上一次的冒进，但每一步都踩得很稳。',
    choices: [
      { id: 'chain_second_startup_success', text: '稳步发展，这次终于成了', effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: 6 }], specialFlag: 'entrepreneur', resourceEffects: [{ resource: 'money', change: 50000 }] } },
      { id: 'chain_second_startup_small', text: '做成了一家小而美的公司', effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'money', change: 25000 }] } },
    ],
    requireEvents: ['chain_career_startup_fail'],
    probability: 1.0,
    minAge: 30,
    maxAge: 42,
  },

  // ================================================================
  // 事件链 6：社交领导线
  // ================================================================

  // 链6节点2：高中学生会核心
  {
    id: 'chain_high_student_leader',
    stage: 'high',
    type: 'positive',
    title: '学生会核心',
    description: '初中当班干部的经历让你积累了组织能力。高中你毫无悬念地进了学生会，很快就成了副主席。你负责策划了校园文化节，三天的活动井然有序，校长在闭幕式上专门表扬了你。',
    choices: [
      {
        id: 'chain_leader_ambitious',
        text: '竞选学生会主席，争取更大的舞台',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'ambition', change: 4 }], resourceEffects: [{ resource: 'connections', change: 10 }] },
      },
      {
        id: 'chain_leader_balanced',
        text: '在学生会和学业之间找平衡',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 2 }, { attribute: 'intelligence', change: 2 }, { attribute: 'mentality', change: 1 }] },
      },
    ],
    requireEvents: ['middle_class_cadre_choice'],
    probability: 1.0,
    minAge: 15,
    maxAge: 17,
    followUpEvents: [
      { choiceId: 'chain_leader_ambitious', eventId: 'chain_uni_organization', delayYears: [1, 3], probability: 0.85 },
      { choiceId: 'chain_leader_balanced', eventId: 'chain_uni_organization', delayYears: [1, 3], probability: 0.6 },
    ],
  },

  // 链6节点3：大学学生组织掌舵人
  {
    id: 'chain_uni_organization',
    stage: 'university',
    type: 'positive',
    title: '学生组织的掌舵人',
    description: '从初中班长到高中学生会，你在组织管理上的天赋越来越明显。大学里你成了学生联合会主席，手下管着十几个社团。辅导员私下说你"以后走管理路线，前途无量"。',
    choices: [
      {
        id: 'chain_org_political',
        text: '入党，考虑将来从政',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'ambition', change: 6 }], specialFlag: 'party_member', resourceEffects: [{ resource: 'connections', change: 15 }] },
      },
      {
        id: 'chain_org_corporate',
        text: '毕业后去企业做管理培训生',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: 10000 }] },
      },
    ],
    requireEvents: ['chain_high_student_leader'],
    probability: 1.0,
    minAge: 19,
    maxAge: 21,
    followUpEvents: [
      { choiceId: '*', eventId: 'chain_career_manager', delayYears: [3, 5], probability: 0.75 },
    ],
  },

  // 链6终点：天生的管理者
  {
    id: 'chain_career_manager',
    stage: 'career',
    type: 'positive',
    title: '天生的管理者',
    description: '你的管理天赋在职场上如虎添翼。三年升主管，五年当经理。从初中第一次当班长开始，你就一直在带领团队——只不过现在带的团队更大了，责任也更重了。',
    choices: [
      { id: 'chain_manager_climb', text: '继续往上爬，目标高管', effects: { attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: 30000 }, { resource: 'connections', change: 10 }] } },
      { id: 'chain_manager_people', text: '做一个让团队快乐的好领导', effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'connections', change: 15 }] } },
    ],
    requireEvents: ['chain_uni_organization'],
    probability: 1.0,
    minAge: 27,
    maxAge: 35,
  },

  // ================================================================
  // 事件链 7：叛逆线
  // ================================================================

  // 链7节点2：叛逆的代价
  {
    id: 'chain_high_rebellion',
    stage: 'high',
    type: 'negative',
    title: '叛逆的代价',
    description: '初中时的网瘾问题延续到了高中。你开始逃课、混社会，和一群"朋友"出入网吧和KTV。成绩一落千丈，班主任已经放弃叫你了。有一天夜里，你看到爸妈悄悄擦眼泪的背影，心里突然被什么东西刺了一下。',
    choices: [
      {
        id: 'chain_rebellion_wake',
        text: '悬崖勒马，重新拿起课本',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 4 }] },
      },
      {
        id: 'chain_rebellion_continue',
        text: '管不了那么多了，继续混',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: -10 }, { attribute: 'mentality', change: -8 }, { attribute: 'constitution', change: -5 }] },
      },
    ],
    requireEvents: ['middle_internet_addiction'],
    probability: 1.0,
    minAge: 16,
    maxAge: 17,
    followUpEvents: [
      { choiceId: 'chain_rebellion_wake', eventId: 'chain_career_redemption', delayYears: [5, 8], probability: 0.7 },
      { choiceId: 'chain_rebellion_continue', eventId: 'chain_career_wasted', delayYears: [3, 6], probability: 0.8 },
    ],
  },

  // 链7终点a：浪子回头
  {
    id: 'chain_career_redemption',
    stage: 'career',
    type: 'positive',
    title: '浪子回头',
    description: '当年那个差点被网瘾毁掉的少年，现在已经成长为一个靠谱的大人。你比同龄人多走了些弯路，但也因此多了一份对生活的珍惜。回头看那段叛逆期，你感谢自己当初选择了悬崖勒马。',
    choices: [
      { id: 'chain_redemption_inspire', text: '用自己的经历激励别人', effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 6 }] } },
      { id: 'chain_redemption_quiet', text: '默默努力，把失去的时间追回来', effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 3 }] } },
    ],
    requireEvents: ['chain_high_rebellion'],
    probability: 1.0,
    minAge: 24,
    maxAge: 32,
  },

  // 链7终点b：蹉跎岁月
  {
    id: 'chain_career_wasted',
    stage: 'career',
    type: 'negative',
    title: '蹉跎岁月',
    description: '没有学历、没有技能，你辗转在各种底层工作中。当年一起混的"兄弟"们早就散了，有的进了监狱，有的也在苦苦挣扎。深夜在出租屋里看天花板的时候，你偶尔会想起初中那个下午，父母苦口婆心让你放下手机的场景。',
    choices: [
      { id: 'chain_wasted_learn', text: '学门手艺，什么时候都不晚', effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'money', change: -5000 }] } },
      { id: 'chain_wasted_accept', text: '认命了，日子凑合过', effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'ambition', change: -5 }] } },
    ],
    requireEvents: ['chain_high_rebellion'],
    probability: 1.0,
    minAge: 22,
    maxAge: 30,
  },

  // ================================================================
  // 事件链 8：健康线
  // ================================================================

  // 链8节点2：健康亮红灯
  {
    id: 'chain_career_health_crisis',
    stage: 'career',
    type: 'negative',
    title: '健康亮红灯',
    description: '之前体检查出的问题恶化了。医生表情严肃地说："必须马上住院，不能再拖了。"你坐在诊室的椅子上，看着那份检查报告，脑海里闪过无数画面——还有太多事没做完。',
    choices: [
      {
        id: 'chain_health_treat',
        text: '积极治疗，一切都会好起来',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 3 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: -40000 }, { resource: 'energy', change: -10 }] },
      },
      {
        id: 'chain_health_ignore',
        text: '吃几片药顶着，工作不能停',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -10 }, { attribute: 'mentality', change: -8 }] },
      },
    ],
    requireEvents: ['career_health_checkup'],
    probability: 1.0,
    minAge: 35,
    maxAge: 55,
    followUpEvents: [
      { choiceId: 'chain_health_treat', eventId: 'chain_career_recovery', delayYears: [1, 2], probability: 0.85 },
      { choiceId: 'chain_health_ignore', eventId: 'chain_career_health_decline', delayYears: [1, 3], probability: 0.75 },
    ],
  },

  // 链8终点a：劫后余生
  {
    id: 'chain_career_recovery',
    stage: 'career',
    type: 'positive',
    title: '劫后余生',
    description: '出院那天，你站在医院门口深吸一口气，觉得空气从未如此清新。大病一场让你重新理解了什么才是人生中最重要的东西——不是加薪，不是升职，而是能健康地活着。',
    choices: [
      { id: 'chain_recovery_lifestyle', text: '彻底改变生活方式，健康第一', effects: { attributeEffects: [{ attribute: 'constitution', change: 6 }, { attribute: 'mentality', change: 6 }], resourceEffects: [{ resource: 'energy', change: 15 }] } },
      { id: 'chain_recovery_balance', text: '注意身体，但工作也不能落下', effects: { attributeEffects: [{ attribute: 'constitution', change: 3 }, { attribute: 'ambition', change: 1 }] } },
    ],
    requireEvents: ['chain_career_health_crisis'],
    probability: 1.0,
    minAge: 36,
    maxAge: 58,
  },

  // 链8终点b：病情恶化
  {
    id: 'chain_career_health_decline',
    stage: 'career',
    type: 'negative',
    title: '病情恶化',
    description: '你以为扛一扛就过去了，但身体给出了最残酷的回答。再次住院时，医生的话让你心沉到谷底。躺在病床上，你想起体检那次如果认真对待就好了。有些事，真的不能心存侥幸。',
    choices: [
      { id: 'chain_decline_fight', text: '拼命治疗，绝不放弃', effects: { attributeEffects: [{ attribute: 'constitution', change: -5 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: -60000 }], deathRisk: 0.15 } },
      { id: 'chain_decline_accept', text: '接受现实，把时间留给家人', effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 3 }], deathRisk: 0.25 } },
    ],
    requireEvents: ['chain_career_health_crisis'],
    probability: 1.0,
    minAge: 37,
    maxAge: 58,
  },

  // ================================================================
  // 事件链 9：贵人线
  // ================================================================

  // 链9节点2：贵人相助
  {
    id: 'chain_mentor_opportunity',
    stage: 'career',
    type: 'positive',
    title: '贵人相助',
    description: '当时在咖啡馆偶遇的那位名人，没想到后来真的联系了你。原来他们一直在寻找某个领域的人才，而你恰好符合要求。"有兴趣来聊聊吗？"——这条消息可能改变你的人生轨迹。',
    choices: [
      {
        id: 'chain_mentor_seize',
        text: '抓住机会，全力以赴',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'connections', change: 20 }, { resource: 'money', change: 30000 }] },
      },
      {
        id: 'chain_mentor_hesitate',
        text: '犹豫不决，错过了最佳窗口',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'luck', change: -5 }] },
      },
    ],
    requireEvents: ['random_meet_celebrity'],
    probability: 1.0,
    minAge: 24,
    maxAge: 50,
    followUpEvents: [
      { choiceId: 'chain_mentor_seize', eventId: 'chain_career_breakthrough', delayYears: [1, 3], probability: 0.8 },
    ],
  },

  // 链9终点：人生转折点
  {
    id: 'chain_career_breakthrough',
    stage: 'career',
    type: 'positive',
    title: '人生转折点',
    description: '贵人的引荐让你进入了一个全新的圈层。你的才能被更多人看到，事业迎来了爆发式增长。回想起那天在咖啡馆的勇气——如果当时没有走上前去打招呼，这一切都不会发生。',
    choices: [
      { id: 'chain_breakthrough_humble', text: '保持谦逊，继续努力', effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: 40000 }, { resource: 'connections', change: 15 }] } },
      { id: 'chain_breakthrough_expand', text: '乘势而上，更上一层楼', effects: { attributeEffects: [{ attribute: 'ambition', change: 6 }], specialFlag: 'famous', resourceEffects: [{ resource: 'money', change: 60000 }] } },
    ],
    requireEvents: ['chain_mentor_opportunity'],
    probability: 1.0,
    minAge: 26,
    maxAge: 55,
  },

  // ================================================================
  // 事件链 10：家庭线
  // ================================================================

  // 链10节点2：要不要孩子
  {
    id: 'chain_career_baby_decision',
    stage: 'career',
    type: 'critical',
    title: '要不要孩子',
    description: '结婚两年了，双方父母开始有意无意地催生。你和伴侣坐在沙发上，认真地讨论了一个晚上。这个决定将彻底改变你们的生活。',
    choices: [
      {
        id: 'chain_baby_yes',
        text: '要，组建一个完整的家',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: 1 }], specialFlag: 'has_child', resourceEffects: [{ resource: 'money', change: -30000 }, { resource: 'energy', change: -10 }] },
      },
      {
        id: 'chain_baby_dink',
        text: '不要，享受二人世界',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'ambition', change: 3 }], specialFlag: 'dink', resourceEffects: [{ resource: 'money', change: 10000 }] },
      },
    ],
    requireEvents: ['career_marriage'],
    probability: 1.0,
    minAge: 28,
    maxAge: 38,
    followUpEvents: [
      { choiceId: 'chain_baby_yes', eventId: 'chain_career_parenting', delayYears: [1, 3], probability: 0.9 },
      { choiceId: 'chain_baby_dink', eventId: 'chain_elder_dink_life', delayYears: [20, 30], probability: 0.7 },
    ],
  },

  // 链10节点3：育儿的酸甜苦辣
  {
    id: 'chain_career_parenting',
    stage: 'career',
    type: 'neutral',
    title: '育儿的酸甜苦辣',
    description: '孩子出生后，你的生活被彻底颠覆。半夜的啼哭、奶粉尿布的开销、辅导作业时的崩溃……但当孩子第一次叫你"爸爸/妈妈"的时候，你觉得一切都值得。',
    choices: [
      {
        id: 'chain_parenting_devoted',
        text: '全心投入育儿，给孩子最好的陪伴',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: -20000 }, { resource: 'energy', change: -10 }] },
      },
      {
        id: 'chain_parenting_career',
        text: '事业和家庭两头抓，压力山大',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -5 }, { attribute: 'constitution', change: -3 }] },
      },
    ],
    requireEvents: ['chain_career_baby_decision'],
    probability: 1.0,
    minAge: 30,
    maxAge: 42,
    followUpEvents: [
      { choiceId: 'chain_parenting_devoted', eventId: 'chain_career_family_harmony', delayYears: [5, 10], probability: 0.8 },
      { choiceId: 'chain_parenting_career', eventId: 'chain_career_family_conflict', delayYears: [3, 6], probability: 0.6 },
    ],
  },

  // 链10终点a：温馨的家
  {
    id: 'chain_career_family_harmony',
    stage: 'career',
    type: 'positive',
    title: '温馨的家',
    description: '孩子渐渐长大，学会了骑自行车、考上了不错的学校。周末全家一起做饭，客厅里传来笑声。你偶尔看着窗外发呆，觉得人生最大的成功不在办公室里，而在这个小小的家里。',
    choices: [
      { id: 'chain_harmony_grateful', text: '珍惜当下，用心维护这个家', effects: { attributeEffects: [{ attribute: 'mentality', change: 7 }, { attribute: 'charisma', change: 3 }] } },
      { id: 'chain_harmony_travel', text: '带全家出去旅行，创造更多回忆', effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 1 }], resourceEffects: [{ resource: 'money', change: -15000 }] } },
    ],
    requireEvents: ['chain_career_parenting'],
    probability: 1.0,
    minAge: 38,
    maxAge: 55,
  },

  // 链10终点b：家庭矛盾爆发
  {
    id: 'chain_career_family_conflict',
    stage: 'career',
    type: 'negative',
    title: '家庭矛盾爆发',
    description: '你把太多精力放在了工作上，忽略了家人的感受。伴侣说"你心里只有工作"，孩子说"你从来不参加我的活动"。一天晚上，伴侣递给你一份冷冰冰的文件——是离婚协议。',
    choices: [
      { id: 'chain_conflict_reconcile', text: '深刻反省，努力挽回', effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: -5 }, { attribute: 'charisma', change: 3 }] } },
      { id: 'chain_conflict_divorce', text: '签了，也许放手才是对彼此的善良', effects: { attributeEffects: [{ attribute: 'mentality', change: -10 }], resourceEffects: [{ resource: 'money', change: -30000 }] } },
    ],
    requireEvents: ['chain_career_parenting'],
    probability: 1.0,
    minAge: 35,
    maxAge: 50,
  },

  // 链10终点c：丁克的晚年
  {
    id: 'chain_elder_dink_life',
    stage: 'elder',
    type: 'neutral',
    title: '丁克的晚年',
    description: '没有孩子的你们，退休后有了充裕的时间和积蓄。你们结伴旅行、养花、读书。朋友们忙着带孙子的时候，你在咖啡馆看夕阳。偶尔会想"如果当初要了孩子"，但很快就释然了——每一种人生都有它的圆满。',
    choices: [
      { id: 'chain_dink_travel', text: '环游世界，活出精彩', effects: { attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'money', change: -20000 }] } },
      { id: 'chain_dink_quiet', text: '安静生活，享受平淡', effects: { attributeEffects: [{ attribute: 'mentality', change: 7 }] } },
    ],
    requireEvents: ['chain_career_baby_decision'],
    probability: 1.0,
    minAge: 60,
    maxAge: 75,
  },
]
