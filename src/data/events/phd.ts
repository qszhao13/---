import type { GameEvent } from '../../types/game'

export const phdEvents: GameEvent[] = [
  // 科研瓶颈
  {
    id: 'phd_research_bottleneck',
    stage: 'phd',
    type: 'negative',
    title: '科研瓶颈',
    description: '六个月了，你的实验每次都卡在同一个地方。代码改了八十七个版本，数据处理方法换了五种，结果依然差强人意。师弟已经发了两篇论文，你的还在投稿中。',
    choices: [
      {
        id: 'change_approach',
        text: '彻底换个方向，另辟蹊径',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -3 }], resourceEffects: [{ resource: 'energy', change: -10 }] },
        preview: '破釜沉舟，或许柳暗花明',
      },
      {
        id: 'seek_collaboration',
        text: '找同领域研究者合作',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'intelligence', change: 4 }], resourceEffects: [{ resource: 'connections', change: 10 }] },
        preview: '集思广益，合作解决难题',
      },
      {
        id: 'grind_through',
        text: '硬扛，每天做到凌晨才走',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'constitution', change: -8 }, { attribute: 'mentality', change: -8 }] },
        preview: '用时间换成果，但身体会报警',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    minAge: 25,
    maxAge: 28,
  },

  // 论文发表SCI
  {
    id: 'phd_sci_published',
    stage: 'phd',
    type: 'positive',
    title: 'SCI顶刊录用！',
    description: '邮件通知来的那一刻，你以为自己看花眼了。重读了五遍："Your manuscript has been accepted for publication in Nature." 你站在实验室里，窗外的阳光忽然变得格外耀眼。',
    choices: [
      {
        id: 'big_celebration',
        text: '请全实验室吃大餐！',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 7 }], resourceEffects: [{ resource: 'money', change: -20 }, { resource: 'connections', change: 15 }] },
        preview: '喜悦加倍分享，感情更进一步',
      },
      {
        id: 'continue_research',
        text: '低调庆祝，继续下一个项目',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 7 }, { attribute: 'intelligence', change: 3 }] },
        preview: '真正的强者永远在路上',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 25,
    maxAge: 28,
  },

  // 国际会议
  {
    id: 'phd_international_conference',
    stage: 'phd',
    type: 'positive',
    title: '飞往国际会议',
    description: '你第一次飞到欧洲参加顶级学术会议。坐在台下，你和引用了无数次的论文作者坐在同一个大厅里。会后的鸡尾酒会上，一位知名教授主动走过来说想讨论你的研究。',
    choices: [
      {
        id: 'network_actively',
        text: '积极社交，认识各路大牛',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'connections', change: 20 }] },
        preview: '认识了未来合作者，甚至潜在推荐人',
      },
      {
        id: 'focus_on_talk',
        text: '专注听报告，汲取学术营养',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 7 }, { attribute: 'ambition', change: 3 }] },
        preview: '学到了最前沿的研究进展',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    minAge: 25,
    maxAge: 28,
  },

  // 延毕风险
  {
    id: 'phd_extension_risk',
    stage: 'phd',
    type: 'negative',
    title: '延毕警报！',
    description: '博士三年级，导师在组会上说："现在距离毕业还差两篇SCI，你的进度……" 他停顿了一下，你知道后面那句话是什么。同门师兄已经延毕两年，整个人像变了个人。',
    choices: [
      {
        id: 'sprint_to_finish',
        text: '冲刺模式，发誓按时毕业',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'intelligence', change: 4 }, { attribute: 'constitution', change: -8 }, { attribute: 'mentality', change: -8 }] },
        preview: '玩命赶进度，可能成功，也可能过劳',
      },
      {
        id: 'accept_extension',
        text: '接受延毕，慢慢来',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'energy', change: -5 }] },
        preview: '好饭不怕晚，延毕不丢人',
      },
      {
        id: 'change_research_topic',
        text: '快速换个容易发表的小题目',
        effects: { attributeEffects: [{ attribute: 'luck', change: 3 }, { attribute: 'intelligence', change: 1 }, { attribute: 'ambition', change: -3 }] },
        preview: '妥协换效率，先毕业再说',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 27,
    maxAge: 28,
  },

  // 学术圈政治
  {
    id: 'phd_academic_politics',
    stage: 'phd',
    type: 'negative',
    title: '学术圈的水很深',
    description: '你发现一个教授在抄另一个教授的想法，评审意见里也有明显的门派偏袒。有师兄悄悄告诉你："学术界和官场一样，得搞清楚站队。"',
    choices: [
      {
        id: 'stay_neutral',
        text: '明哲保身，专注做研究',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'charisma', change: -2 }] },
        preview: '洁身自好，但难免被孤立',
      },
      {
        id: 'join_side',
        text: '站好队，借势发展',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'connections', change: 10 }] },
        preview: '有靠山好乘凉，但良心有点过意不去',
      },
      {
        id: 'expose_misconduct',
        text: '实名举报学术不端',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'luck', change: -5 }, { attribute: 'mentality', change: -8 }], resourceEffects: [{ resource: 'connections', change: -10 }] },
        preview: '正义之举，但可能引火烧身',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 25,
    maxAge: 28,
  },

  // 熬夜实验
  {
    id: 'phd_overnight_experiment',
    stage: 'phd',
    type: 'negative',
    title: '通宵实验室',
    description: '实验需要每隔两小时取样，整整48小时。你一个人留在实验室，窗外从深夜到黎明再到白天。第38小时，你在实验台前睡着，手里还拿着移液枪。',
    choices: [
      {
        id: 'power_through',
        text: '咬牙撑过48小时',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -8 }, { attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }] },
        preview: '实验数据完整，人几乎废了',
      },
      {
        id: 'ask_for_help',
        text: '叫师弟来轮班',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'connections', change: 5 }] },
        preview: '学会求助是一种成熟',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 25,
    maxAge: 28,
  },

  // 重大发现
  {
    id: 'phd_major_discovery',
    stage: 'phd',
    type: 'positive',
    title: '重大发现！',
    description: '一次意外的实验失误，却产生了完全出乎意料的结果。你反复验证了十二次，每次结果都一样。你意识到，你可能发现了一个前人从未观察到的现象——这可能是你博士生涯最重要的时刻。',
    choices: [
      {
        id: 'publish_quickly',
        text: '快速整理，投顶刊抢发表',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 7 }, { attribute: 'luck', change: 3 }], resourceEffects: [{ resource: 'energy', change: -15 }] },
        preview: '学术界就是争第一，先发者为王',
      },
      {
        id: 'thorough_study',
        text: '深入研究透彻，再发高质量文章',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 9 }, { attribute: 'ambition', change: 4 }], resourceEffects: [{ resource: 'energy', change: -10 }] },
        preview: '磨刀不误砍柴工，做精做透',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    minAge: 25,
    maxAge: 28,
  },

  // 身体亮红灯
  {
    id: 'phd_health_warning',
    stage: 'phd',
    type: 'negative',
    title: '身体发出警报',
    description: '你已经连续六个月没有休假。最近总是头疼、腰疼，眼睛干涩得像沙漠。体检报告出来，有三个指标异常，医生说："你这个年纪怎么把自己弄成这样？"',
    choices: [
      {
        id: 'take_rest',
        text: '强制休假一周，好好恢复',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 6 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'energy', change: 15 }] },
        preview: '身体是革命的本钱，必须保',
      },
      {
        id: 'ignore_health',
        text: '无所谓，吃点药继续干',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -10 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: -10 }] },
        preview: '为科研燃烧自己，代价沉重',
      },
      {
        id: 'exercise_routine',
        text: '建立运动习惯，边研究边养生',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 4 }, { attribute: 'mentality', change: 3 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'energy', change: 10 }] },
        preview: '找到工作与健康的平衡点',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    minAge: 25,
    maxAge: 28,
  },

  // 导师跑路
  {
    id: 'phd_supervisor_leaves',
    stage: 'phd',
    type: 'negative',
    title: '导师突然离职！',
    description: '导师突然宣布接受了美国某大学的职位，下学期就走。他说会尽力帮你找新导师，但他手头的课题经费可能会断。你愣在原地，不知道接下来该怎么办。',
    choices: [
      {
        id: 'follow_supervisor',
        text: '申请跟导师去美国',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'charisma', change: 4 }], resourceEffects: [{ resource: 'money', change: -30 }, { resource: 'connections', change: 15 }] },
        preview: '出走海外，视野大开，但代价不小',
      },
      {
        id: 'find_new_supervisor',
        text: '在本校找新导师重新开始',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'ambition', change: 1 }, { attribute: 'mentality', change: -5 }] },
        preview: '坎坷的选择，但留在原地继续走',
      },
      {
        id: 'leave_phd',
        text: '趁机退学，直接就业',
        effects: { stageJump: 'career', attributeEffects: [{ attribute: 'ambition', change: -5 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: 15 }] },
        preview: '转换赛道，人生哪里都是路',
      },
    ],
    autoResolve: false,
    probability: 0.15,
    minAge: 25,
    maxAge: 27,
  },

  // 博士答辩
  {
    id: 'phd_dissertation_defense',
    stage: 'phd',
    type: 'critical',
    title: '博士答辩',
    description: '五年的汗水凝聚成今天这两个小时。走廊里的灯光有点晃眼，你深呼吸，推开答辩室的门。五位评审教授，其中两位是你从未见过的校外专家。你在心里说：我准备好了。',
    choices: [
      {
        id: 'pass_with_distinction',
        text: '超常发挥，获评优秀',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 7 }, { attribute: 'ambition', change: 4 }], resourceEffects: [{ resource: 'connections', change: 15 }] },
        preview: '学术生涯的高光时刻，铺垫美好前程',
      },
      {
        id: 'pass_normally',
        text: '正常发挥，顺利通过',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 4 }] },
        preview: '不出意外，拿到博士学位',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 27,
    maxAge: 28,
  },

  // 博士毕业选择
  {
    id: 'phd_graduation_choice',
    stage: 'phd',
    type: 'critical',
    title: '博士之后，何去何从',
    description: '博士毕业了，你是少数拿到这张文凭的人。博后、高校教职、企业研究院、创业……每一条路都有人走，每一条都值得认真考量。',
    choices: [
      {
        id: 'postdoc',
        text: '做博士后，继续学术积累',
        effects: { stageJump: 'career', attributeEffects: [{ attribute: 'intelligence', change: 6 }, { attribute: 'ambition', change: 4 }], resourceEffects: [{ resource: 'money', change: 5 } ] },
        preview: '学术路上再深耕几年',
      },
      {
        id: 'faculty_position',
        text: '申请高校教职，当老师做研究',
        effects: { stageJump: 'career', specialFlag: 'academic', attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'charisma', change: 4 }], resourceEffects: [{ resource: 'connections', change: 15 }] },
        requirements: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 65 }],
        preview: '桃李天下，学术理想的完美归宿',
      },
      {
        id: 'industry_rd',
        text: '加入企业研究院，高薪搞研究',
        effects: { stageJump: 'career', attributeEffects: [{ attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'money', change: 40 }] },
        preview: '研究与商业结合，薪资丰厚',
      },
      {
        id: 'tech_startup_phd',
        text: '用博士技术创业',
        effects: { stageJump: 'career', specialFlag: 'entrepreneur', attributeEffects: [{ attribute: 'ambition', change: 9 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'money', change: -20 }] },
        requirements: [{ type: 'attribute', target: 'ambition', operator: '>=', value: 65 }],
        preview: '把前沿技术变成商业价值，豪赌一把',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 27,
    maxAge: 28,
  },

  // 与同届博士生相处
  {
    id: 'phd_peer_pressure',
    stage: 'phd',
    type: 'neutral',
    title: '同届博士的比较',
    description: '同届的同学Linking刚发了一篇Cell，另一个Zhao接连在Nature子刊发文。你盯着自己那篇还在第一轮审稿的论文，刷着朋友圈，感觉自己是废物。',
    choices: [
      {
        id: 'be_inspired',
        text: '把压力变动力，加油追上',
        effects: { attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -3 }] },
        preview: '良性竞争让人进步',
      },
      {
        id: 'accept_own_pace',
        text: '接受自己的节奏，走好自己的路',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'ambition', change: 1 }] },
        preview: '比较是痛苦的根源，专注自身才是解药',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 25,
    maxAge: 28,
  },
]
