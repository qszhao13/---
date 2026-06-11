import type { GameEvent } from '../../types/game'

export const universityEvents: GameEvent[] = [
  // 选专业
  {
    id: 'uni_major_choice',
    stage: 'university',
    type: 'critical',
    title: '专业的选择',
    description: '大学报到前，志愿表上填的专业让你一直纠结。辅导员说："专业决定命运。" 你的父母希望你选一个"稳定"的专业，但你内心其实有别的想法……',
    choices: [
      {
        id: 'follow_passion',
        text: '选择自己热爱的专业',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'energy', change: 10 }] },
        preview: '热情是最好的老师，但现实也很骨感',
      },
      {
        id: 'follow_parents',
        text: '听父母的，选热门就业专业',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -3 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: 5000 }] },
        preview: '钱途光明，但你总觉得少了点什么',
      },
      {
        id: 'random_choice',
        text: '随机填了个专业，听天由命',
        effects: { attributeEffects: [{ attribute: 'luck', change: 3 }, { attribute: 'ambition', change: -2 }] },
        preview: '人生充满意外，也许歪打正着呢？',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 18,
    maxAge: 18,
  },

  // 室友关系 - 好
  {
    id: 'uni_roommate_good',
    stage: 'university',
    type: 'positive',
    title: '天降神室友',
    description: '你的室友简直是人间宝藏！会修电脑、会做饭，还会辅导你高数。每天宿舍里笑声不断，连查寝的老师都忍不住笑着走了。',
    choices: [
      {
        id: 'become_friends',
        text: '积极交流，成为好兄弟/好姐妹',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'connections', change: 10 }] },
        preview: '多一个挚友，人生路上不孤单',
      },
      {
        id: 'keep_distance',
        text: '保持礼貌距离，专注学习',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }] },
        preview: '佛系相处，相安无事',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    minAge: 18,
    maxAge: 21,
  },

  // 室友关系 - 差
  {
    id: 'uni_roommate_bad',
    stage: 'university',
    type: 'negative',
    title: '极品室友驾到',
    description: '你的室友凌晨两点还在打电话、不洗袜子、借东西不还……最绝的是他/她还觉得是你太敏感。辅导员调解三次，问题依然存在。你的黑眼圈越来越深。',
    choices: [
      {
        id: 'confront',
        text: '正面交涉，据理力争',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: -3 }] },
        preview: '也许能解决，也许会更僵',
      },
      {
        id: 'apply_change',
        text: '申请换宿舍',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'luck', change: -2 }], resourceEffects: [{ resource: 'energy', change: 5 }] },
        preview: '眼不见心不烦，换个环境重新出发',
      },
      {
        id: 'endure',
        text: '忍了，躲在图书馆',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -5 }] },
        preview: '苦中作乐，学习倒是进步了',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 18,
    maxAge: 21,
  },

  // 社团招新
  {
    id: 'uni_club_recruit',
    stage: 'university',
    type: 'neutral',
    title: '社团招新大战',
    description: '开学第一周，操场上摆满了社团招新摊位。学生会、辩论社、吉他社、编程社、篮球队……每个社团都在热情地向你招手，还有人塞给你一杯奶茶。',
    choices: [
      {
        id: 'join_student_union',
        text: '加入学生会，锻炼组织能力',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'connections', change: 10 }, { resource: 'energy', change: -8 }] },
        preview: '人脉广了，但事也多了',
      },
      {
        id: 'join_tech_club',
        text: '加入技术/学术社团',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'connections', change: 5 }] },
        preview: '志同道合，技能蹭蹭涨',
      },
      {
        id: 'join_hobby',
        text: '加入兴趣社团（乐队/绘画/话剧）',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 4 }] },
        preview: '生活有了色彩，压力也小了很多',
      },
      {
        id: 'join_none',
        text: '不加，我只想躺平',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'energy', change: 10 }] },
        preview: '省心省力，但少了很多故事',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    unique: true,
    minAge: 18,
    maxAge: 18,
  },

  // 恋爱表白
  {
    id: 'uni_confession',
    stage: 'university',
    type: 'positive',
    title: '心动时刻',
    description: '图书馆对座那个人，总是在你抬头时对你笑。今天他/她鼓起勇气，递来一张纸条："我喜欢你，我们能不能在一起？" 你的心跳漏了半拍。',
    choices: [
      {
        id: 'accept',
        text: '答应了！开始甜甜的恋爱',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 6 }], resourceEffects: [{ resource: 'energy', change: -5 }, { resource: 'money', change: -10000 }] },
        preview: '恋爱使人快乐，但钱包和时间都减少了',
      },
      {
        id: 'reject_politely',
        text: '委婉拒绝，保持朋友关系',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: -2 }] },
        preview: '理性战胜冲动，但有点小遗憾',
      },
      {
        id: 'think_about_it',
        text: '说"让我想想"，拖了三周',
        effects: { attributeEffects: [{ attribute: 'luck', change: -3 }, { attribute: 'mentality', change: -3 }] },
        preview: '最后对方等累了，你错失了缘分',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 18,
    maxAge: 21,
  },

  // 兼职打工
  {
    id: 'uni_parttime_job',
    stage: 'university',
    type: 'neutral',
    title: '兼职还是不兼职？',
    description: '生活费见底了，同学都说兼职能锻炼人。奶茶店、家教、外卖员……各种兼职机会扑面而来。但期末考试还有两个月，你有点犹豫。',
    choices: [
      {
        id: 'tutoring',
        text: '做家教，又赚钱又复习',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'charisma', change: 1 }], resourceEffects: [{ resource: 'money', change: 20000 }, { resource: 'energy', change: -10 }] },
        preview: '教是最好的学，钱包也鼓了',
      },
      {
        id: 'internship',
        text: '找专业对口的实习',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: 10000 }, { resource: 'connections', change: 8 }, { resource: 'energy', change: -15 }] },
        preview: '早点积累经验，毕业不慌',
      },
      {
        id: 'delivery',
        text: '跑外卖，自由又能锻炼身体',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 3 }], resourceEffects: [{ resource: 'money', change: 25000 }, { resource: 'energy', change: -20 }] },
        preview: '风吹日晒，但钱来得实在',
      },
      {
        id: 'no_job',
        text: '专心学习，不打工',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }], resourceEffects: [{ resource: 'energy', change: 10 }] },
        preview: '成绩可能会好，但生活费得省着花',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    minAge: 18,
    maxAge: 21,
  },

  // 挂科危机
  {
    id: 'uni_fail_subject',
    stage: 'university',
    type: 'negative',
    title: '挂科预警！',
    description: '期末考试前三天，教务系统显示你有一门课出勤率不足、平时分只有18分。老师在群里发了一条消息："期末满分也无法通过的同学，请做好准备。" 你冷汗直流——那个人说的是你。',
    choices: [
      {
        id: 'cram_study',
        text: '通宵抱佛脚，疯狂背题',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'constitution', change: -5 }, { attribute: 'mentality', change: -5 }] },
        preview: '也许能擦边过，代价是几天没睡好',
      },
      {
        id: 'ask_teacher',
        text: '去找老师谈谈，请求补救机会',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: -3 }] },
        preview: '厚脸皮是一种技能，或许老师会通融',
      },
      {
        id: 'accept_retake',
        text: '认了，准备补考',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'money', change: -5000 }] },
        preview: '背水一战，补考必须全力以赴',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    minAge: 18,
    maxAge: 21,
  },

  // 考英语四六级
  {
    id: 'uni_cet_exam',
    stage: 'university',
    type: 'neutral',
    title: '四六级备考',
    description: '英语四级报名了，同学们纷纷开始背单词、刷真题。你手里握着一本厚厚的四级词汇书，看着上面密密麻麻的单词，有点想摆烂。',
    choices: [
      {
        id: 'study_hard',
        text: '认真备考三个月，誓死通过',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'energy', change: -10 }] },
        preview: '努力不会白费，英语水平蹭蹭涨',
      },
      {
        id: 'lazy_study',
        text: '随便备备，过了算运气',
        effects: { attributeEffects: [{ attribute: 'luck', change: 1 }, { attribute: 'intelligence', change: 1 }] },
        preview: '听天由命，结果难说',
      },
      {
        id: 'skip_exam',
        text: '忘记报名了……',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'luck', change: -3 }] },
        preview: '悔青了肠子，只能等下一次',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    minAge: 18,
    maxAge: 20,
  },

  // 考驾照
  {
    id: 'uni_drivers_license',
    stage: 'university',
    type: 'neutral',
    title: '考驾照风波',
    description: '放假期间，父母给你报了驾照班。教练脾气暴躁，一边骂你"猪都比你聪明"，一边让你再来一次。科目三考场上你手心都是汗。',
    choices: [
      {
        id: 'pass_exam',
        text: '咬牙坚持，一把过科目三',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 1 }, { attribute: 'mentality', change: 3 }, { attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'money', change: -30000 } ] },
        preview: '从此你是有本之人！',
      },
      {
        id: 'failed_twice',
        text: '科目三挂了两次，补考成功',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'money', change: -40000 }] },
        preview: '多花了点钱，但终于拿到本了',
      },
      {
        id: 'give_up',
        text: '放弃考驾照，以后再说',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'energy', change: 10 }] },
        preview: '躺平了，反正城里有地铁',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    minAge: 18,
    maxAge: 21,
  },

  // 毕业实习
  {
    id: 'uni_internship',
    stage: 'university',
    type: 'neutral',
    title: '大四实习季',
    description: '大四开学，辅导员说："实习是必修课，没有实习证明拿不到毕业证。" 你打开招聘软件，上面的要求清一色写着："应届生，有1-3年工作经验。" 你感到一阵眩晕。',
    choices: [
      {
        id: 'big_company',
        text: '投互联网大厂，实习打工人',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }, { attribute: 'constitution', change: -5 }], resourceEffects: [{ resource: 'money', change: 15000 }, { resource: 'connections', change: 10 } ] },
        preview: '简历好看了，但人也累了',
      },
      {
        id: 'small_company',
        text: '去小公司，啥都要学但锻炼多',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'money', change: 5000 }, { resource: 'energy', change: -5 }] },
        preview: '一个人当三个人用，成长贼快',
      },
      {
        id: 'fake_internship',
        text: '找熟人盖个章，实习报告网上买',
        effects: { attributeEffects: [{ attribute: 'luck', change: -5 }, { attribute: 'mentality', change: -5 }] },
        preview: '省事儿，但心里总不踏实',
      },
    ],
    autoResolve: false,
    probability: 0.8,
    unique: true,
    minAge: 21,
    maxAge: 21,
  },

  // 通宵打游戏
  {
    id: 'uni_gaming_allnighter',
    stage: 'university',
    type: 'negative',
    title: '开黑开到天亮',
    description: '宿舍五连败，室友说"再来一把"，结果一把变十把，窗帘缝隙里已经透出了清晨的阳光。今天上午有三节课，你感到前所未有的困意袭来。',
    choices: [
      {
        id: 'skip_class',
        text: '翘课补觉，人不睡觉会死的',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 1 }, { attribute: 'intelligence', change: -5 }, { attribute: 'luck', change: -2 }] },
        preview: '睡得香，但出勤率又低了',
      },
      {
        id: 'attend_class_zombie',
        text: '顶着黑眼圈去上课',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -5 }, { attribute: 'intelligence', change: 1 } ] },
        preview: '你在教室里睡着了三次，但没被点名',
      },
      {
        id: 'quit_game',
        text: '删了游戏，痛定思痛',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -3 }] },
        preview: '戒掉了！学习成绩明显提升',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 18,
    maxAge: 21,
  },

  // 图书馆自习
  {
    id: 'uni_library_study',
    stage: 'university',
    type: 'positive',
    title: '图书馆占座大战',
    description: '期末周，凌晨五点半，你发现图书馆门口已经排起了长队。好不容易抢到一个座位，旁边坐的是你一直暗恋的人，两人相视一笑，不约而同地打开了同一本参考书。',
    choices: [
      {
        id: 'focus_study',
        text: '心无旁骛，刷题冲分',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 6 }], resourceEffects: [{ resource: 'energy', change: -5 }] },
        preview: '期末成绩喜人',
      },
      {
        id: 'chat_with_crush',
        text: '借机搭讪，借个橡皮当理由',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'connections', change: 5 }] },
        preview: '成功交到朋友，说不定还有更多',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 18,
    maxAge: 21,
  },

  // 参加比赛获奖
  {
    id: 'uni_competition_win',
    stage: 'university',
    type: 'positive',
    title: '比赛获奖！',
    description: '你参加了全国大学生数学建模/编程/创新创业大赛，熬了三个通宵，吃了九盒外卖，终于交上了作品。颁奖典礼上，你的名字被念到了。',
    choices: [
      {
        id: 'celebrate',
        text: '和队友大吃一顿庆祝',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'money', change: -15000 }, { resource: 'connections', change: 5 }] },
        preview: '人生值得庆祝的时刻',
      },
      {
        id: 'add_resume',
        text: '记录成就，放进简历',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'connections', change: 5 }] },
        preview: '含金量十足，未来面试加分',
      },
    ],
    autoResolve: false,
    probability: 0.25,
    minAge: 18,
    maxAge: 21,
  },

  // 创业想法
  {
    id: 'uni_startup_idea',
    stage: 'university',
    type: 'neutral',
    title: '一个亿的想法',
    description: '你和室友在宿舍聊天，突然想到了一个"绝世"商业创意——一款专门帮助大学生约自习室的App。你们越聊越兴奋，觉得自己是下一个马云。',
    choices: [
      {
        id: 'start_business',
        text: '干！组建团队，注册公司',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 9 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'money', change: -20000 }, { resource: 'energy', change: -15 }, { resource: 'connections', change: 10 }] },
        preview: '九死一生，但创业精神值得鼓励',
      },
      {
        id: 'write_plan',
        text: '先写商业计划书，参加创业比赛',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'energy', change: -5 }] },
        preview: '稳中求进，万一拿到投资呢',
      },
      {
        id: 'sleep_on_it',
        text: '睡一觉，明天就忘了',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }] },
        preview: '躺平界的传统艺能',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 18,
    maxAge: 21,
    conditions: [{ type: 'attribute', target: 'ambition', operator: '>=', value: 50 }],
    followUpEvents: [
      { choiceId: 'start_business', eventId: 'chain_career_first_startup', delayYears: [2, 4], probability: 0.8 },
      { choiceId: 'write_plan', eventId: 'chain_career_first_startup', delayYears: [3, 5], probability: 0.5 },
    ],
  },

  // 志愿者活动
  {
    id: 'uni_volunteer',
    stage: 'university',
    type: 'positive',
    title: '志愿者时光',
    description: '学校组织去山区支教，为期两周。孩子们清澈的眼神让你动容，黑板上歪歪扭扭写着"谢谢老师"。你突然觉得，生活不只有绩点和工资。',
    choices: [
      {
        id: 'dedicate',
        text: '全身心投入，当个好老师',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 6 }, { attribute: 'ambition', change: 3 }] },
        preview: '赠人玫瑰，手有余香',
      },
      {
        id: 'just_photos',
        text: '拍了很多照片，发了朋友圈',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: 1 }] },
        preview: '至少留了美好的记忆',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 18,
    maxAge: 21,
  },

  // 出国交换
  {
    id: 'uni_exchange',
    stage: 'university',
    type: 'positive',
    title: '出国交换机会',
    description: '学校有一个去欧洲交流半年的名额，你通过了笔试，下一关是面试。这意味着要暂别舒适的宿舍，去异国他乡独自生活半年。',
    choices: [
      {
        id: 'go_exchange',
        text: '去！世界那么大，我要看看',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 4 }], resourceEffects: [{ resource: 'money', change: -30000 }, { resource: 'connections', change: 15 }] },
        preview: '开阔眼界，人生大不同',
      },
      {
        id: 'give_up_exchange',
        text: '放弃，异乡生活太麻烦了',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'energy', change: 5 }] },
        preview: '安全感很重要，但可能会后悔',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    minAge: 19,
    maxAge: 21,
  },

  // 被分手
  {
    id: 'uni_breakup',
    stage: 'university',
    type: 'negative',
    title: '分手',
    description: '你们在一起一年了。昨天他/她发来消息："我们分手吧，不合适。" 你反复看了十几遍，试图找出哪里出了问题，但什么都没找到。宿舍的室友沉默地递给你一罐啤酒。',
    choices: [
      {
        id: 'sad_but_move_on',
        text: '难过几天，但振作起来',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'ambition', change: 3 }] },
        preview: '伤心是正常的，生活还要继续',
      },
      {
        id: 'depression',
        text: '一蹶不振，好久走不出来',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -12 }, { attribute: 'intelligence', change: -3 }, { attribute: 'constitution', change: -3 }] },
        preview: '青春的痛，需要时间来抚平',
      },
      {
        id: 'focus_study_after_breakup',
        text: '化悲痛为动力，疯狂学习',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 4 }, { attribute: 'mentality', change: -3 }] },
        preview: '用成绩证明自己，倒也是种疗愈',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 18,
    maxAge: 21,
  },

  // 毕业论文
  {
    id: 'uni_thesis',
    stage: 'university',
    type: 'negative',
    title: '毕业论文危机',
    description: '距离论文提交还有七天，你打开文档，发现自己写了1200字，要求是15000字。导师发来消息："你的开题报告我记得你定的是机器学习方向，怎么现在变成了文学赏析？"',
    choices: [
      {
        id: 'sprint_write',
        text: '七天七夜，硬肝完成',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'constitution', change: -8 }, { attribute: 'mentality', change: -5 }] },
        preview: '肝出来了！不管质量如何，先活着',
      },
      {
        id: 'ask_for_extension',
        text: '厚着脸皮请求延期',
        effects: { attributeEffects: [{ attribute: 'charisma', change: -3 }, { attribute: 'mentality', change: -5 }] },
        preview: '导师不一定同意，但可以一试',
      },
      {
        id: 'use_ai',
        text: '借助AI工具辅助写作',
        effects: { attributeEffects: [{ attribute: 'luck', change: 3 }, { attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: -3 }] },
        preview: '提高效率，但心里有点虚',
      },
    ],
    autoResolve: false,
    probability: 0.8,
    unique: true,
    minAge: 21,
    maxAge: 21,
  },

  // 毕业季
  {
    id: 'uni_graduation_ceremony',
    stage: 'university',
    type: 'positive',
    title: '告别的季节',
    description: '毕业典礼上，校长的讲话你一句没听进去。你想的是入学时的那个傍晚，四个人抬着行李箱，第一次走进宿舍。四年转瞬即逝，今天是最后一次穿着学士服拍照。',
    choices: [
      {
        id: 'celebrate_graduation',
        text: '好好办个毕业聚会，不醉不归',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 6 }], resourceEffects: [{ resource: 'money', change: -20000 }, { resource: 'connections', change: 10 }] },
        preview: '难忘的夜晚，人生路上的珍贵记忆',
      },
      {
        id: 'quiet_farewell',
        text: '在校园里静静走一圈，告别',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'ambition', change: 3 }] },
        preview: '无声的告别，有时比喧嚣更深刻',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 21,
    maxAge: 22,
  },

  // 毕业旅行
  {
    id: 'uni_grad_trip',
    stage: 'university',
    type: 'positive',
    title: '毕业旅行',
    description: '拿到毕业证的第二天，你和三个好朋友订了去云南的票。大家都不知道未来在哪，但此刻只想在苍山洱海边发呆，什么都不想。',
    choices: [
      {
        id: 'go_trip',
        text: '出发！现在不玩，以后没机会了',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 7 }, { attribute: 'constitution', change: 3 }, { attribute: 'charisma', change: 1 }], resourceEffects: [{ resource: 'money', change: -25000 }] },
        preview: '心灵充了电，面对未来更有勇气',
      },
      {
        id: 'skip_trip',
        text: '没钱，还是先找工作吧',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'money', change: 5000 }] },
        preview: '务实，但少了一段珍贵的记忆',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    minAge: 21,
    maxAge: 22,
  },

  // 投简历
  {
    id: 'uni_job_application',
    stage: 'university',
    type: 'neutral',
    title: '简历海投',
    description: '你在招聘软件上投了50份简历，收到2个已读不回，1个婉拒，47个石沉大海。不知道是简历的问题，还是这个世界的问题。',
    choices: [
      {
        id: 'polish_resume',
        text: '找人改简历，重新投',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'connections', change: 3 }] },
        preview: '磨刀不误砍柴工',
      },
      {
        id: 'use_connections',
        text: '找人内推，托关系',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'connections', change: -5 }, { resource: 'money', change: 5000 }] },
        preview: '人脉是最大的生产力',
      },
      {
        id: 'keep_sending',
        text: '继续海投，量变引起质变',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 1 }, { attribute: 'luck', change: 1 }] },
        preview: '坚持就是胜利，也许下一封就是offer',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    minAge: 21,
    maxAge: 22,
  },

  // 拿到offer
  {
    id: 'uni_first_offer',
    stage: 'university',
    type: 'positive',
    title: '第一个Offer！',
    description: 'HR打来电话："恭喜你通过面试，我们希望你能加入我们团队。" 你差点把手机摔到地上。虽然工资不算高，但那一刻，你觉得自己终于踏入了大人的世界。',
    choices: [
      {
        id: 'accept_offer',
        text: '接受！先上岸再说',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'money', change: 10000 }] },
        preview: '有份工作就是好的，未来慢慢发展',
      },
      {
        id: 'negotiate_salary',
        text: '厚着脸皮谈薪资',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'money', change: 20000 }] },
        preview: '不谈永远不涨，谈了说不定成功',
      },
      {
        id: 'decline_wait_better',
        text: '拒绝，继续等更好的机会',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'luck', change: -3 }, { attribute: 'mentality', change: -5 }] },
        preview: '高风险高回报，博一博',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    minAge: 21,
    maxAge: 22,
  },

  // 考研决定
  {
    id: 'uni_postgrad_decision',
    stage: 'university',
    type: 'neutral',
    title: '要不要考研？',
    description: '大三下学期，身边的人都开始谈论考研。有人说"现在本科学历不够用"，有人说"读研只是逃避就业"。你拿着一份招聘JD，看着上面"硕士及以上优先"的字样，陷入沉思。',
    choices: [
      {
        id: 'prepare_postgrad',
        text: '决定考研！开始备考',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'energy', change: -10 }] },
        preview: '考研之路漫漫，先定个目标',
      },
      {
        id: 'work_first',
        text: '先工作，积累经验',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'money', change: 10000 }] },
        preview: '社会大学也是大学',
      },
      {
        id: 'undecided',
        text: '先混着，等等再看',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -3 }, { attribute: 'luck', change: 1 }] },
        preview: '拖延症晚期，明天再说',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    minAge: 20,
    maxAge: 21,
  },

  // 大学毕业 - 关键选择
  {
    id: 'uni_graduation_choice',
    stage: 'university',
    type: 'critical',
    title: '毕业，然后呢？',
    description: '学士帽抛上了天，四年时光就此画上句号。站在人生的十字路口，你握着毕业证书，深呼一口气。这个选择，将决定你人生的下一个篇章。',
    choices: [
      {
        id: 'start_career',
        text: '直接就业，踏入职场',
        effects: { stageJump: 'career', attributeEffects: [{ attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'money', change: 15000 }] },
        preview: '进入社会，开始打拼',
      },
      {
        id: 'take_gaokao_grad',
        text: '考研，继续深造',
        effects: { stageJump: 'graduate', attributeEffects: [{ attribute: 'intelligence', change: 4 }], resourceEffects: [{ resource: 'energy', change: -10 }] },
        preview: '学历更上一层楼',
      },
      {
        id: 'study_abroad',
        text: '出国留学',
        effects: { stageJump: 'graduate', attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'charisma', change: 4 }], resourceEffects: [{ resource: 'money', change: -50000 }] },
        preview: '开阔视野，镀金归来',
      },
      {
        id: 'civil_servant_exam',
        text: '考公务员，上岸为目标',
        effects: { stageJump: 'career', specialFlag: 'civil_servant', attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 1 }] },
        preview: '铁饭碗，稳稳当当',
      },
      {
        id: 'start_own_business',
        text: '创业！干一番大事业',
        effects: { stageJump: 'career', specialFlag: 'entrepreneur', attributeEffects: [{ attribute: 'ambition', change: 9 }], resourceEffects: [{ resource: 'money', change: -30000 }, { resource: 'energy', change: -15 }] },
        requirements: [{ type: 'attribute', target: 'ambition', operator: '>=', value: 55 }],
        preview: '九死一生，但可能改变世界',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 22,
    maxAge: 22,
  },
  {
    id: 'money_scholarship',
    stage: 'university',
    type: 'positive',
    title: '拿到奖学金',
    description: '期末成绩出来，你的绩点排在专业前5%，学校通知你获得了一等奖学金。奖金打到卡里的那天，你请室友吃了一顿好的，剩下的钱存着——这是你第一笔"凭本事赚的钱"。',
    choices: [
      {
        id: 'happy',
        text: '努力没有白费',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'money', change: 8000 }] },
      },
    ],
    autoResolve: true,
    probability: 0.3,
    unique: false,
    cooldown: 2,
    conditions: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 65 }],
  },
  {
    id: 'money_summer_job',
    stage: 'university',
    type: 'neutral',
    title: '暑假打工',
    description: '暑假你在奶茶店找了份兼职，每天站八个小时，做几百杯奶茶。一个月下来，你赚了三千多块，虽然累得够呛，但花自己赚的钱买东西，感觉完全不一样。',
    choices: [
      {
        id: 'save_it',
        text: '攒起来当生活费',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'money', change: 3500 }] },
      },
      {
        id: 'spend_it',
        text: '犒劳自己买点好的',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: 1000 }] },
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    minAge: 19,
    maxAge: 21,
  },
  {
    id: 'money_scammed',
    stage: 'university',
    type: 'negative',
    title: '被骗了',
    description: '你在网上看到一个"高薪兼职"广告，交了押金后对方就消失了。你盯着被拉黑的聊天记录发呆了很久，那是你半个月的生活费。你没敢跟家里说，接下来两周靠泡面撑过去了。',
    choices: [
      {
        id: 'learn_lesson',
        text: '吃一堑长一智',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: -2000 }] },
      },
    ],
    autoResolve: true,
    probability: 0.25,
    unique: true,
    minAge: 18,
    maxAge: 21,
    conditions: [{ type: 'attribute', target: 'intelligence', operator: '<', value: 55 }],
  },
]
