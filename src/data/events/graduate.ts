import type { GameEvent } from '../../types/game'

export const graduateEvents: GameEvent[] = [
  // 选导师
  {
    id: 'grad_choose_supervisor',
    stage: 'graduate',
    type: 'critical',
    title: '选导师：人生大考',
    description: '研究生入学，选导师比当年高考还让你紧张。A老师课题有钱但据说"无情push"，B老师温和但基本放养，C老师年轻有冲劲儿但资源少。实验室的师兄悄悄对你说："选导师等于选爹妈，三思啊！"',
    choices: [
      {
        id: 'choose_strict',
        text: '选A老师，严厉出高徒',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 7 }, { attribute: 'ambition', change: 4 }, { attribute: 'constitution', change: -5 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: 10000 }] },
        preview: '高压出成果，但人会很累',
      },
      {
        id: 'choose_relaxed',
        text: '选B老师，自由自在',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'energy', change: 10 }] },
        preview: '轻松，但成果全看自觉',
      },
      {
        id: 'choose_young',
        text: '选C老师，共同成长',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'charisma', change: 3 }, { attribute: 'intelligence', change: 4 }], resourceEffects: [{ resource: 'connections', change: 8 }] },
        preview: '充满活力，未来一起拼',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 22,
    maxAge: 22,
  },

  // 开题报告
  {
    id: 'grad_proposal_defense',
    stage: 'graduate',
    type: 'neutral',
    title: '开题报告惊魂',
    description: '开题答辩当天，你站在讲台上，看着台下五位教授，腿开始发抖。你的PPT第三页有个拼写错误，但已经来不及改了。答辩主席推了推眼镜说："你这个研究方向……"',
    choices: [
      {
        id: 'confident_defend',
        text: '镇定发挥，从容应对质疑',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 3 }] },
        preview: '教授们点头了，你通过了',
      },
      {
        id: 'stumble_but_pass',
        text: '磕磕绊绊，但勉强过关',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -3 }, { attribute: 'intelligence', change: 1 }] },
        preview: '狼狈通过，但研究方向需要大改',
      },
      {
        id: 'major_revision',
        text: '被要求大修，一个月后重新答辩',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'intelligence', change: 4 }], resourceEffects: [{ resource: 'energy', change: -10 }] },
        preview: '被打回重来，痛苦但有收获',
      },
    ],
    autoResolve: false,
    probability: 0.9,
    unique: true,
    minAge: 22,
    maxAge: 22,
  },

  // 实验室日常
  {
    id: 'grad_lab_daily',
    stage: 'graduate',
    type: 'neutral',
    title: '实验室的一天',
    description: '今天是周六，你坐在实验室里，窗外阳光明媚，室友发来消息说在烧烤。你看看电脑屏幕上跑了四小时的代码，刚刚报错了。',
    choices: [
      {
        id: 'keep_working',
        text: '继续！Debug到天黑',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'constitution', change: -5 }, { attribute: 'mentality', change: -5 }] },
        preview: '科研人就是这样，痛并快乐着',
      },
      {
        id: 'take_break',
        text: '出去玩一天，明天再肝',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 3 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'energy', change: 10 }] },
        preview: '休息是为了更好地出发',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    minAge: 22,
    maxAge: 24,
  },

  // 论文被拒
  {
    id: 'grad_paper_rejected',
    stage: 'graduate',
    type: 'negative',
    title: '论文被拒稿了',
    description: '投出去两个月的论文，审稿意见终于回来了："This paper lacks novelty and the experiments are insufficient." 你在屏幕前坐了二十分钟，一动不动。导师看了一眼说："改改再投。"',
    choices: [
      {
        id: 'revise_resubmit',
        text: '按意见修改，重新投稿',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -3 }], resourceEffects: [{ resource: 'energy', change: -10 }] },
        preview: '磨砺出精品，改了N版终于中了',
      },
      {
        id: 'change_venue',
        text: '换个期刊/会议重新投',
        effects: { attributeEffects: [{ attribute: 'luck', change: 3 }, { attribute: 'ambition', change: 1 }] },
        preview: '换个赛道，换个运气',
      },
      {
        id: 'give_up_paper',
        text: '心灰意冷，暂时放弃这篇',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'ambition', change: -5 }] },
        preview: '逃避不是答案，但也很正常',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    minAge: 22,
    maxAge: 24,
  },

  // 发表论文
  {
    id: 'grad_paper_accepted',
    stage: 'graduate',
    type: 'positive',
    title: '论文录用了！',
    description: '"We are pleased to inform you that your manuscript has been accepted." 你读了三遍才相信这是真的。导师破天荒地夸了你一句，你激动得手都在抖。',
    choices: [
      {
        id: 'celebrate_paper',
        text: '请导师和师兄弟吃饭庆祝',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 6 }], resourceEffects: [{ resource: 'money', change: -15000 }, { resource: 'connections', change: 10 }] },
        preview: '喜悦要分享才完整',
      },
      {
        id: 'keep_working_hard',
        text: '再接再厉，继续投下一篇',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'intelligence', change: 3 }] },
        preview: '用成绩说话，科研人的态度',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 22,
    maxAge: 24,
  },

  // 读博 vs 就业
  {
    id: 'grad_phd_or_work',
    stage: 'graduate',
    type: 'neutral',
    title: '读博还是就业？',
    description: '研二下学期，同学有人找到了月薪两万的工作，有人拿到了博士录取通知。导师暗示你可以留下读博，HR也发来面试邀请。你不知道自己究竟想要什么。',
    choices: [
      {
        id: 'continue_phd',
        text: '读博，学术路走到底',
        effects: { stageJump: 'phd', attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 4 }], resourceEffects: [{ resource: 'energy', change: -10 }] },
        requirements: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 55 }],
        preview: '学术巅峰，但路还很长',
      },
      {
        id: 'go_to_work',
        text: '毕业就业，赚钱去',
        effects: { stageJump: 'career', attributeEffects: [{ attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'money', change: 20000 }] },
        preview: '研究生学历，就业起点不低',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    minAge: 23,
    maxAge: 24,
  },

  // 学术会议
  {
    id: 'grad_academic_conference',
    stage: 'graduate',
    type: 'positive',
    title: '参加学术会议',
    description: '你的论文被学术会议录用，这是你第一次在国际会议上做报告。台下坐着来自世界各地的研究者，有你引用过论文的大牛，也有同你一样紧张的年轻学者。',
    choices: [
      {
        id: 'present_well',
        text: '精心准备，做了精彩报告',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 4 }], resourceEffects: [{ resource: 'connections', change: 15 }] },
        preview: '认识了很多同行，眼界大开',
      },
      {
        id: 'nervous_presentation',
        text: '太紧张，报告磕磕绊绊',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: -3 }], resourceEffects: [{ resource: 'connections', change: 5 }] },
        preview: '第一次难免失误，下次会更好',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 22,
    maxAge: 24,
  },

  // 与导师矛盾
  {
    id: 'grad_supervisor_conflict',
    stage: 'graduate',
    type: 'negative',
    title: '导师翻脸了',
    description: '你按照导师的想法做了实验，结果和他的预判相反，导师却在组会上说："这个结果完全是因为你实验做得不规范！" 你知道自己没错，但导师掌握着你的毕业权。',
    choices: [
      {
        id: 'argue_back',
        text: '据理力争，用数据说话',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -5 }] },
        preview: '需要勇气，也可能适得其反',
      },
      {
        id: 'swallow_anger',
        text: '忍着，毕业要紧',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -10 }, { attribute: 'intelligence', change: 1 }] },
        preview: '委屈，但研究生的忍耐力都是练出来的',
      },
      {
        id: 'seek_mediation',
        text: '找其他老师调解',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'connections', change: -3 }] },
        preview: '借助外力化解矛盾',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    minAge: 22,
    maxAge: 24,
  },

  // 师兄师姐内卷
  {
    id: 'grad_lab_competition',
    stage: 'graduate',
    type: 'negative',
    title: '实验室的内卷',
    description: '师兄每天早八到晚十二，周末无休，还经常发消息暗示你"没有你努力"。实验室的荣誉名额只有一个，但竞争者有四个人。你感觉压力大到快喘不过气。',
    choices: [
      {
        id: 'join_the_race',
        text: '卷！我也能做到早八晚十二',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 4 }, { attribute: 'constitution', change: -8 }, { attribute: 'mentality', change: -8 }] },
        preview: '成绩上去了，人也快垮了',
      },
      {
        id: 'focus_quality',
        text: '不比数量比质量，做精品研究',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: 3 }] },
        preview: '做自己，以质取胜',
      },
      {
        id: 'ignore_pressure',
        text: '摆烂，随便过',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: -8 }, { attribute: 'intelligence', change: -3 }] },
        preview: '活着比什么都重要，但可能延毕',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 22,
    maxAge: 24,
  },

  // 研究突破
  {
    id: 'grad_research_breakthrough',
    stage: 'graduate',
    type: 'positive',
    title: '突破！',
    description: '凌晨两点，你盯着屏幕上的实验结果，突然意识到——这个结果意味着你的假设是对的！你的手颤抖着截图，激动得想出去对着夜空嚎一嗓子。',
    choices: [
      {
        id: 'immediate_publish',
        text: '立即整理数据，赶快发论文',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 6 }], resourceEffects: [{ resource: 'energy', change: -10 }] },
        preview: '抢占先机，学术界就是快鱼吃慢鱼',
      },
      {
        id: 'verify_first',
        text: '反复验证，确保结果可靠',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'luck', change: 3 }, { attribute: 'mentality', change: 3 }] },
        preview: '严谨是科研的生命线',
      },
    ],
    autoResolve: false,
    probability: 0.25,
    minAge: 22,
    maxAge: 24,
  },

  // 焦虑失眠
  {
    id: 'grad_anxiety_insomnia',
    stage: 'graduate',
    type: 'negative',
    title: '失眠的夜晚',
    description: '凌晨三点，你躺在床上，脑子里全是"论文什么时候能发""毕业后能做什么""我到底适不适合读研"。这样的夜晚已经持续一个月了，黑眼圈深得吓人。',
    choices: [
      {
        id: 'seek_counseling',
        text: '找心理咨询师聊聊',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'charisma', change: 1 }], resourceEffects: [{ resource: 'money', change: -10000 }] },
        preview: '鼓起勇气求助是智慧',
      },
      {
        id: 'exercise_more',
        text: '开始运动，跑步发泄',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 4 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'energy', change: 8 }] },
        preview: '运动是天然的抗抑郁药',
      },
      {
        id: 'endure_alone',
        text: '强撑着，告诉自己熬过去就好',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -8 }, { attribute: 'constitution', change: -5 }] },
        preview: '独自承受，长期下去很危险',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 22,
    maxAge: 24,
  },

  // 研究生谈恋爱
  {
    id: 'grad_relationship',
    stage: 'graduate',
    type: 'positive',
    title: '研究生的爱情',
    description: '同在图书馆备考的你们，在同一排书架前相遇了三次。第三次他/她把自己买的咖啡递给你说："你看起来比我还困。" 那一刻，你感觉生活有了颜色。',
    choices: [
      {
        id: 'start_dating',
        text: '认识一下，开始交往',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 6 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'energy', change: -5 }] },
        preview: '科研苦海中多了一个同行人',
      },
      {
        id: 'just_friends',
        text: '保持普通朋友关系',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'connections', change: 5 }] },
        preview: '专注学业，缘分将来再说',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 22,
    maxAge: 24,
  },

  // 兼职
  {
    id: 'grad_parttime',
    stage: 'graduate',
    type: 'neutral',
    title: '研究生去兼职？',
    description: '研究生补贴实在太少了，一个月就够吃饭的。你发现一个助教兼职机会，每周两节课，时薪不错。但导师隐约说过"要多花时间在实验室"。',
    choices: [
      {
        id: 'take_parttime',
        text: '接了，钱包优先',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: -3 }], resourceEffects: [{ resource: 'money', change: 15000 }, { resource: 'energy', change: -10 }] },
        preview: '经济压力小了，时间压力大了',
      },
      {
        id: 'decline_parttime',
        text: '拒绝，专心科研',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'energy', change: 5 }] },
        preview: '专注才能出成果',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    minAge: 22,
    maxAge: 24,
  },

  // 毕业答辩
  {
    id: 'grad_thesis_defense',
    stage: 'graduate',
    type: 'critical',
    title: '毕业答辩！',
    description: '三年的成果浓缩成这45分钟。你站在答辩台上，导师坐在台下，表情严肃却有那么一点点藏不住的期待。你深呼吸，点开第一页PPT——"各位老师好，我叫×××……"',
    choices: [
      {
        id: 'brilliant_defense',
        text: '发挥出色，精彩答辩',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 6 }], resourceEffects: [{ resource: 'connections', change: 10 }] },
        preview: '掌声雷动，导师露出了欣慰的笑容',
      },
      {
        id: 'pass_barely',
        text: '磕磕绊绊，勉强通过',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'intelligence', change: 1 }] },
        preview: '小修通过，终于毕业了！',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 24,
    maxAge: 25,
  },

  // 研究生毕业抉择
  {
    id: 'grad_graduation_choice',
    stage: 'graduate',
    type: 'critical',
    title: '硕士毕业，路在何方',
    description: '硕士学位证书拿到手，你站在人生新的起点。有人说读博能实现学术梦想，有人说该出去赚钱了，也有朋友拉你一起创业。这个选择，不着急，但也不能拖太久。',
    choices: [
      {
        id: 'phd_path',
        text: '攻读博士，向学术巅峰冲击',
        effects: { stageJump: 'phd', attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 4 }] },
        requirements: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 60 }],
        preview: '学术的路，没有尽头',
      },
      {
        id: 'industry_job',
        text: '进入业界，硕士薪资还不错',
        effects: { stageJump: 'career', attributeEffects: [{ attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'money', change: 25000 }] },
        preview: '学以致用，开始赚真金白银',
      },
      {
        id: 'startup_after_grad',
        text: '和同学一起创业',
        effects: { stageJump: 'career', specialFlag: 'entrepreneur', attributeEffects: [{ attribute: 'ambition', change: 9 }], resourceEffects: [{ resource: 'money', change: -20000 }] },
        requirements: [{ type: 'attribute', target: 'ambition', operator: '>=', value: 60 }],
        preview: '把研究成果产品化，不当打工人',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 24,
    maxAge: 25,
  },
]
