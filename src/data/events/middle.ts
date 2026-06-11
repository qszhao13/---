import type { GameEvent } from '../../types/game'

export const middleEvents: GameEvent[] = [
  // ==================== 自动事件 ====================
  {
    id: 'middle_puberty_trouble',
    stage: 'middle',
    type: 'neutral',
    title: '青春期来袭',
    description: '你发现自己的情绪变得像天气预报一样不准确——明明没什么大事，却会突然想哭；明明不讨厌任何人，却对爸妈的一句话火冒三丈。生物课上老师讲了激素，你如醍醐灌顶：原来罪魁祸首是荷尔蒙。但这个理解并不能帮你控制它。',
    choices: [],
    autoResolve: true,
    probability: 0.95,
    unique: true,
    minAge: 12,
    maxAge: 13,
  },
  {
    id: 'middle_physical_development',
    stage: 'middle',
    type: 'neutral',
    title: '身体在悄悄变化',
    description: '你长高了一大截，裤子短了，声音也开始"破"——说话时突然变调，在最不该的时候让全班哄堂大笑。体育课换衣服变成了一件需要技巧的事，你开始在意镜子里的自己，这种自我审视将陪伴你很多年。',
    choices: [],
    autoResolve: true,
    probability: 0.9,
    unique: true,
    minAge: 12,
    maxAge: 14,
  },
  {
    id: 'middle_monthly_exam',
    stage: 'middle',
    type: 'neutral',
    title: '月考排名公布',
    description: '老师在教室门口贴出了全班排名榜，同学们蜂拥而上，以一种近乎残忍的效率找到了自己的名字。你看到你的排名，用三秒钟完成了"看榜——处理情绪——调整表情"的全过程，然后若无其事地走开——但心里已经翻江倒海。',
    choices: [],
    autoResolve: true,
    probability: 0.9,
  },
  {
    id: 'middle_pe_exam',
    stage: 'middle',
    type: 'neutral',
    title: '体育中考备战',
    description: '中考体育要算分了，项目包括长跑、立定跳远和仰卧起坐。你苦练了整整一学期，1000米从喘到虚脱到勉强合格。体育老师说"再练！再练！"，你的膝盖说"我不行了"。最终考试当天，你发挥了这辈子最佳水平，擦线过关。',
    choices: [],
    autoResolve: true,
    probability: 1,
    unique: true,
    minAge: 14,
    maxAge: 15,
  },
  {
    id: 'middle_military_training',
    stage: 'middle',
    type: 'neutral',
    title: '初中军训',
    description: '入学第一周是军训。骄阳似火，你们在操场站了一天的军姿，有两个同学直接晕倒被抬走。教官喊"稍息立正"的声音在你梦里回响了好几天。军训的最后一天你们表演了方阵，居然有点动容——也不知道是真的感动，还是终于结束了的如释重负。',
    choices: [],
    autoResolve: true,
    probability: 0.9,
    unique: true,
    minAge: 12,
    maxAge: 12,
  },
  {
    id: 'middle_first_crush',
    stage: 'middle',
    type: 'positive',
    title: '初恋的萌芽',
    description: '班里有个同学，你发现自己会莫名其妙地注意对方——对方今天穿了什么颜色的外套，今天有没有看你一眼，今天讲话的时候笑没有笑。你跟好朋友悄悄说了，朋友一脸懂的表情。这种甜蜜又忐忑的感觉，是你人生中第一次尝到的味道。',
    choices: [],
    autoResolve: true,
    probability: 0.75,
    unique: true,
    minAge: 12,
    maxAge: 14,
  },
  {
    id: 'middle_fight_with_parents',
    stage: 'middle',
    type: 'negative',
    title: '和爸妈大吵一架',
    description: '起因可能是手机被没收，可能是成绩不理想，可能只是一句"你不懂我"。总之你把房门摔得震天响，爸妈在门外的沉默比吵架更让人难受。第二天早上你装作什么都没发生，妈妈把早饭端到你面前也没说什么——这道无声的和解，是这个家庭的默认语言。',
    choices: [],
    autoResolve: true,
    probability: 0.85,
  },
  {
    id: 'middle_idol_chasing',
    stage: 'middle',
    type: 'neutral',
    title: '疯狂追星',
    description: '你迷上了一个偶像，手机壁纸换了，课本封面贴了，零花钱全用来买了专辑和周边。爸妈不理解，说"有那功夫不如多看书"。你把耳机音量调到最大，沉浸在偶像的世界里，觉得自己和他们之间有某种神秘的联结——管他呢，这就是青春。',
    choices: [],
    autoResolve: true,
    probability: 0.65,
  },
  {
    id: 'middle_all_nighter',
    stage: 'middle',
    type: 'neutral',
    title: '人生第一次通宵',
    description: '借助春节走亲戚的空档，你和表哥彻夜打游戏，一直撑到天亮。窗帘缝里透进来的晨光让你产生了一种奇异的成就感，仿佛越过了什么重要的门槛。爸爸早上七点看到你红着眼睛还坐在电视前，深吸一口气，说了一个字："滚。"',
    choices: [],
    autoResolve: true,
    probability: 0.6,
    unique: true,
    minAge: 13,
  },
  {
    id: 'middle_exam_result',
    stage: 'middle',
    type: 'critical',
    title: '中考出分',
    description: '夏天，手机屏幕上显示出了那个数字，三年的努力在这一刻被量化成了几个冷冰冰的分数。你盯着屏幕看了很久，然后打电话给爸妈——无论这个数字是多少，那个暑假你都将面临人生的第一个重要岔路口。',
    choices: [],
    autoResolve: true,
    probability: 1,
    unique: true,
    minAge: 15,
    maxAge: 15,
  },

  // ==================== 有选择的事件 ====================
  {
    id: 'middle_arts_science_tendency',
    stage: 'middle',
    type: 'neutral',
    title: '我到底是理科脑还是文科脑',
    description: '你发现自己在某些科目上明显比其他科目顺手。物理化学需要硬磕，历史地理却读得津津有味（或者反过来）。老师说现在要开始有意识地培养方向感了，爸妈也在问你的想法。',
    choices: [
      {
        id: 'choice_science_path',
        text: '我适合理科，死磕数理化',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: -3 },
          ],
          specialFlag: 'science_tendency',
        },
        preview: '🧠+7 💗-3',
      },
      {
        id: 'choice_arts_path',
        text: '我喜欢文科，语史政地更对我胃口',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'ambition', change: 1 },
          ],
          specialFlag: 'arts_tendency',
        },
        preview: '🎭+7 🔥+3',
      },
      {
        id: 'choice_balanced',
        text: '全面发展，哪科弱补哪科',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'charisma', change: 2 },
          ],
        },
        preview: '🧠+4 🎭+4',
      },
    ],
    autoResolve: false,
    probability: 0.85,
    unique: true,
    minAge: 13,
  },
  {
    id: 'middle_romance_choice',
    stage: 'middle',
    type: 'neutral',
    title: '要不要表白',
    description: '你暗恋的那个人最近总是和你说话，今天还帮你捡了掉落的钢笔，递过来时笑了一下。好朋友说"明显是喜欢你！快去表白！"，另一个朋友说"初中谈恋爱会影响成绩，忍一忍"。你要怎么做？',
    choices: [
      {
        id: 'choice_confess',
        text: '鼓起勇气去表白',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: 1 },
            { attribute: 'intelligence', change: -4 },
          ],
          specialFlag: 'middle_school_romance',
        },
        preview: '🎭+5 💗+3 🧠-4',
      },
      {
        id: 'choice_keep_secret',
        text: '放在心里，专注学习',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -2 },
          ],
        },
        preview: '🧠+5 💗-2',
      },
      {
        id: 'choice_write_letter',
        text: '写一封信塞进对方课桌，不署名',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'luck', change: 1 },
            { attribute: 'mentality', change: 2 },
          ],
        },
        preview: '🎭+3 🍀+3 💗+4',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    unique: true,
    minAge: 13,
    maxAge: 14,
  },
  {
    id: 'middle_competition_choice',
    stage: 'middle',
    type: 'positive',
    title: '参加学科竞赛',
    description: '学校选拔参加市级学科竞赛，你的成绩符合报名要求。竞赛训练每周三次，放学后要多留两小时，假期也要补课，但获奖对高中名校有帮助。',
    choices: [
      {
        id: 'choice_compete_hard',
        text: '全力以赴，冲击获奖',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 7 },
            { attribute: 'mentality', change: -6 },
            { attribute: 'ambition', change: 3 },
          ],
          specialFlag: 'middle_competition_participant',
        },
        requirements: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 60 }],
        preview: '🧠+12 💗-6 🔥+5',
      },
      {
        id: 'choice_compete_casual',
        text: '参加参加，体验为主',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 1 },
          ],
        },
        preview: '🧠+6 🔥+2',
      },
      {
        id: 'choice_no_compete',
        text: '放弃竞赛，专心中考',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
        },
        preview: '🧠+4 💗+3',
      },
    ],
    autoResolve: false,
    probability: 0.55,
    unique: true,
    conditions: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 55 }],
  },
  {
    id: 'middle_conflict_choice',
    stage: 'middle',
    type: 'negative',
    title: '和同学发生了冲突',
    description: '你和班里一个同学因为一件小事起了摩擦，对方在背后说了你的坏话，还传到了你耳朵里。你现在很愤怒，觉得必须做出回应，但不知道怎么做才合适。',
    choices: [
      {
        id: 'choice_confront',
        text: '当面质问，把话说清楚',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
        },
        preview: '🎭+4 💗+2',
      },
      {
        id: 'choice_ignore',
        text: '无视对方，冷处理',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -3 },
            { attribute: 'intelligence', change: 1 },
          ],
        },
        preview: '💗-3 🧠+2',
      },
      {
        id: 'choice_retaliate',
        text: '以其人之道还治其人之身，也去说坏话',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: -5 },
            { attribute: 'mentality', change: -4 },
          ],
        },
        preview: '🎭-5 💗-4',
      },
      {
        id: 'choice_teacher_help',
        text: '找班主任调解',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'charisma', change: -2 },
          ],
        },
        preview: '💗+4 🎭-2',
      },
    ],
    autoResolve: false,
    probability: 0.6,
  },
  {
    id: 'middle_summer_plan',
    stage: 'middle',
    type: 'neutral',
    title: '暑假怎么安排',
    description: '期末考试结束，整整两个月的暑假等着你。爸妈给你列了一个"建议清单"，但最终决定权给了你。',
    choices: [
      {
        id: 'choice_summer_study',
        text: '报补习班，提前预习下学期',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: -5 },
          ],
        },
        preview: '🧠+8 💗-5',
      },
      {
        id: 'choice_summer_travel',
        text: '出去旅行，开阔眼界',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: 3 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [{ resource: 'money', change: -100 }],
        },
        requirements: [{ type: 'wealth', target: 'familyWealth', operator: '>=', value: 'lower_middle' }],
        preview: '🎭+5 💗+6 🔥+3 💰-10',
      },
      {
        id: 'choice_summer_relax',
        text: '躺平，睡到自然醒',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 4 },
            { attribute: 'constitution', change: -2 },
          ],
        },
        preview: '💗+8 💪-2',
      },
      {
        id: 'choice_summer_part_time',
        text: '偷偷找个兼职赚零花钱',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [{ resource: 'money', change: 80 }],
        },
        preview: '🔥+6 🎭+3 💰+8',
      },
    ],
    autoResolve: false,
    probability: 0.9,
    minAge: 13,
    maxAge: 14,
  },
  {
    id: 'middle_high_school_choice',
    stage: 'middle',
    type: 'critical',
    title: '中考志愿填报',
    description: '中考成绩出来了，现在要填报高中志愿。这是你人生中第一个真正意义上的重大抉择，它将深刻影响接下来的三年乃至更远的未来。',
    choices: [
      {
        id: 'choice_top_high',
        text: '冲击市重点高中',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -5 },
            { attribute: 'ambition', change: 4 },
          ],
          specialFlag: 'top_high_school',
        },
        requirements: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 68 }],
        preview: '🧠+5 💗-5 🔥+8',
      },
      {
        id: 'choice_good_high',
        text: '选择区重点，稳扎稳打',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
          specialFlag: 'good_high_school',
        },
        requirements: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 50 }],
        preview: '🧠+4 💗+2',
      },
      {
        id: 'choice_regular_high',
        text: '进普通高中，努力逆袭',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'ambition', change: 2 },
          ],
        },
        preview: '💗+3 🔥+4',
      },
      {
        id: 'choice_vocational',
        text: '报考职高/中专，走技术路线',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'mentality', change: 3 },
          ],
          specialFlag: 'vocational_school',
        },
        preview: '🔥+3 💗+5',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 15,
    maxAge: 15,
  },
  {
    id: 'middle_internet_addiction',
    stage: 'middle',
    type: 'negative',
    title: '快要网瘾了',
    description: '你发现自己越来越离不开手机，每天刷视频刷到凌晨，作业能拖就拖，成绩开始下滑。爸妈察觉后收走了手机，你在房间里坐立不安，脑子里全是没看完的短视频。',
    choices: [
      {
        id: 'choice_accept',
        text: '接受管控，主动戒断',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 1 },
            { attribute: 'ambition', change: 2 },
          ],
        },
        preview: '🧠+6 💗+2 🔥+4',
      },
      {
        id: 'choice_sneak',
        text: '表面答应，暗中找其他设备继续玩',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: -4 },
            { attribute: 'mentality', change: -5 },
            { attribute: 'charisma', change: -3 },
          ],
        },
        preview: '🧠-4 💗-5 🎭-3',
      },
      {
        id: 'choice_negotiate',
        text: '和父母谈判，争取每天一小时',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
        },
        preview: '🎭+4 💗+3',
      },
    ],
    autoResolve: false,
    probability: 0.65,
    unique: true,
    minAge: 13,
    followUpEvents: [
      { choiceId: 'choice_sneak', eventId: 'chain_high_rebellion', delayYears: [2, 3], probability: 0.75 },
    ],
  },
  {
    id: 'middle_class_cadre_choice',
    stage: 'middle',
    type: 'neutral',
    title: '要不要当班干部',
    description: '班主任找到你，说同学们推荐你参选班委。当班干部有面子，老师也会多关注你，但每天要负责纪律和收作业，班级活动要带头组织，压力不小。',
    choices: [
      {
        id: 'choice_become_leader',
        text: '接受，当个好班长',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: -2 },
          ],
          specialFlag: 'class_leader_middle',
        },
        preview: '🎭+8 🔥+5 💗-2',
      },
      {
        id: 'choice_decline_leader',
        text: '婉拒，专注自己的学习',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
        },
        preview: '🧠+4 💗+3',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [{ type: 'attribute', target: 'charisma', operator: '>=', value: 50 }],
    followUpEvents: [
      { choiceId: 'choice_become_leader', eventId: 'chain_high_student_leader', delayYears: [2, 3], probability: 0.75 },
    ],
  },
  {
    id: 'middle_extra_reading_choice',
    stage: 'middle',
    type: 'positive',
    title: '课外书的选择',
    description: '你在图书馆借书，书架上摆满了各种类型的课外读物，你只能带走两本。这个选择会悄悄影响你的思维方式。',
    choices: [
      {
        id: 'choice_read_literature',
        text: '选文学名著（四大名著/世界名著）',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'intelligence', change: 2 },
          ],
        },
        preview: '🎭+6 🧠+4',
      },
      {
        id: 'choice_read_science',
        text: '选科普读物（物理/天文/生物）',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'ambition', change: 1 },
          ],
        },
        preview: '🧠+8 🔥+3',
      },
      {
        id: 'choice_read_history',
        text: '选历史人文类（人物传记/历史故事）',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'charisma', change: 2 },
          ],
        },
        preview: '🔥+6 🎭+4',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    minAge: 13,
  },
  {
    id: 'middle_tutoring_choice',
    stage: 'middle',
    type: 'neutral',
    title: '要不要报补习班',
    description: '期中考试成绩不理想，爸妈提议报一个数学补习班，每周末上课，一学期费用不菲。你觉得自己只是没发挥好，但爸妈坚持认为需要补。',
    choices: [
      {
        id: 'choice_tutoring_yes',
        text: '去补习，查漏补缺',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 5 },
            { attribute: 'mentality', change: -4 },
          ],
          resourceEffects: [{ resource: 'money', change: -150 }],
        },
        preview: '🧠+9 💗-4 💰-15',
      },
      {
        id: 'choice_self_study',
        text: '自己制定计划，自学提升',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 2 },
          ],
        },
        requirements: [{ type: 'attribute', target: 'ambition', operator: '>=', value: 50 }],
        preview: '🧠+5 🔥+4',
      },
      {
        id: 'choice_no_tutoring',
        text: '不去，相信自己能调整',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'intelligence', change: -2 },
          ],
        },
        preview: '💗+5 🧠-2',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    minAge: 13,
    maxAge: 15,
  },
  {
    id: 'middle_sports_injury',
    stage: 'middle',
    type: 'negative',
    title: '体育课受伤了',
    description: '打篮球时和同学发生碰撞，你的脚踝扭伤，肿了一大片。被送到医务室，校医给你贴了膏药，说要休息两周不能剧烈运动。妈妈接到电话飞奔过来，脸色铁青地看了看你的脚，然后转身找到体育老师进行了一次"友好的交流"——整栋教学楼都听到了。',
    choices: [],
    autoResolve: true,
    probability: 0.35,
    minAge: 12,
    maxAge: 14,
  },
  {
    id: 'middle_new_semester_resolution',
    stage: 'middle',
    type: 'positive',
    title: '新学期立下FLAG',
    description: '新学期第一天，你在崭新的笔记本第一页认认真真写下了本学期目标：年级前50名、每天背20个单词、减少玩手机时间、增加锻炼……写了整整一面。那股劲儿维持到了第三天。但每次翻到那页，你都觉得那个雄心勃勃的自己还没有死透——下次肯定能做到。',
    choices: [],
    autoResolve: true,
    probability: 0.8,
    minAge: 12,
    maxAge: 14,
  },
]
