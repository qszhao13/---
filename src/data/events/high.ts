import type { GameEvent } from '../../types/game'

export const highEvents: GameEvent[] = [
  // ==================== 自动事件 ====================
  {
    id: 'high_military_training',
    stage: 'high',
    type: 'neutral',
    title: '高中军训开幕',
    description: '高一报到第一周就是军训。教官是从部队来的，眼神锐利，站军姿要求一丝不苟。你们站在烈日下，脚下的操场热得能煎蛋，已经有人开始眼前发黑。军训结束那天，你们唱着《我和我的祖国》，惊讶地发现自己居然有点感动——或许只是因为终于可以回宿舍吹空调了。',
    choices: [],
    autoResolve: true,
    probability: 0.95,
    unique: true,
    minAge: 15,
    maxAge: 15,
  },
  {
    id: 'high_mock_exam_ranking',
    stage: 'high',
    type: 'neutral',
    title: '模拟考排名出炉',
    description: '高一第一次大型模拟考成绩出来，年级排名贴在公告栏上。你在人群中找到了自己的名字，数了数前面有多少人，默默算出了到高考还剩多少天。回到座位，周围同学都在讨论分数，你打开错题本，开始了新一轮的自我改造。',
    choices: [],
    autoResolve: true,
    probability: 0.95,
    minAge: 15,
    maxAge: 17,
  },
  {
    id: 'high_senior_year_grind',
    stage: 'high',
    type: 'negative',
    title: '高三冲刺模式启动',
    description: '高三开学，教室里的气氛突然变了。黑板右上角出现了一个倒计时——距高考还有X天。老师开始布置大量题目，作息时间精确到分钟，晚自习延长到十点。你坐在书山题海里，有时会发呆盯着窗外，想象高考结束后大声嚎叫一声的感觉。',
    choices: [],
    autoResolve: true,
    probability: 1,
    unique: true,
    minAge: 17,
    maxAge: 17,
  },
  {
    id: 'high_graduation_photo',
    stage: 'high',
    type: 'positive',
    title: '毕业照那天',
    description: '高三最后一天，全班穿着学士服在操场拍毕业照。摄影师喊了十二次"茄子"，总有人闭眼，总有人没找到位置。拍完之后有人开始哭，哭声传染了一片——那些一起熬过的早读、跑操、月考，突然都变成了珍贵的东西。你在同学的校服背后签了名，那一刻你们都知道，这种纯粹的相聚，再难复现。',
    choices: [],
    autoResolve: true,
    probability: 1,
    unique: true,
    minAge: 17,
    maxAge: 18,
  },
  {
    id: 'high_gaokao_countdown',
    stage: 'high',
    type: 'neutral',
    title: '高考倒计时30天',
    description: '距离高考还有三十天，教室里的空气像被拧紧了的发条。老师们轮番来"打气"，有人讲励志故事，有人讲失败案例。你的书桌上堆满了历年真题，笔记本写了又写，橡皮擦到见底。你知道，所有的努力都将在那两天得到一个答案。',
    choices: [],
    autoResolve: true,
    probability: 1,
    unique: true,
    minAge: 17,
    maxAge: 18,
  },
  {
    id: 'high_insomnia_before_exam',
    stage: 'high',
    type: 'negative',
    title: '考前失眠',
    description: '高考前一晚，你躺在床上，脑子里跑马灯一样过公式、词语、历史年代。翻来覆去到凌晨两点，干脆爬起来把错题翻了一遍。早上六点闹钟响起，眼睛里布满血丝，妈妈端来了热粥。她什么都没说，只是摸了摸你的头——你突然觉得，无论考得怎样，有人等你回来就够了。',
    choices: [],
    autoResolve: true,
    probability: 0.8,
    unique: true,
    minAge: 17,
    maxAge: 18,
  },

  // ==================== 有选择的事件 ====================
  {
    id: 'high_arts_science_split',
    stage: 'high',
    type: 'critical',
    title: '文理分科大决定',
    description: '高一下学期末，学校要求正式确认文理分科。这是真正意义上会改变人生轨迹的选择——不同的科目，不同的同学，不同的大学专业方向，不同的未来。',
    choices: [
      {
        id: 'choice_science_split',
        text: '选理科，冲工科和理科院校',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: -4 },
          ],
          specialFlag: 'science_stream',
        },
        preview: '🧠+8 💗-4',
      },
      {
        id: 'choice_arts_split',
        text: '选文科，走人文社科路线',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'ambition', change: 2 },
          ],
          specialFlag: 'arts_stream',
        },
        preview: '🎭+8 🔥+4',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 15,
    maxAge: 16,
  },
  {
    id: 'high_romance_choice',
    stage: 'high',
    type: 'neutral',
    title: '高中恋爱这道题',
    description: '你和班里一个人越走越近，对方也明显有意思。同学们已经在背后传了，现在摆在你面前的问题是：高中要不要谈恋爱？',
    choices: [
      {
        id: 'choice_high_romance_yes',
        text: '谈，但约定高考前以学习为主',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: 4 },
            { attribute: 'intelligence', change: -5 },
          ],
          specialFlag: 'high_school_romance',
        },
        preview: '🎭+6 💗+8 🧠-5',
      },
      {
        id: 'choice_high_romance_no',
        text: '拒绝，高考完再说',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -3 },
          ],
        },
        preview: '🧠+6 💗-3',
      },
      {
        id: 'choice_high_romance_ambiguous',
        text: '保持暧昧，互相陪伴',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'mentality', change: 2 },
            { attribute: 'intelligence', change: -2 },
          ],
        },
        preview: '🎭+4 💗+4 🧠-2',
      },
    ],
    autoResolve: false,
    probability: 0.65,
    unique: true,
    minAge: 15,
    maxAge: 17,
    followUpEvents: [
      { choiceId: 'choice_high_romance_yes', eventId: 'chain_uni_long_distance', delayYears: [1, 2], probability: 0.85 },
      { choiceId: 'choice_high_romance_no', eventId: 'chain_uni_ex_encounter', delayYears: [2, 3], probability: 0.5 },
      { choiceId: 'choice_high_romance_ambiguous', eventId: 'chain_uni_ex_encounter', delayYears: [2, 3], probability: 0.4 },
    ],
  },
  {
    id: 'high_competition_vs_gaokao',
    stage: 'high',
    type: 'neutral',
    title: '竞赛路线还是高考路线',
    description: '你的成绩引起了数学老师的注意，老师建议你参加数学竞赛，走竞赛保送路线。但竞赛极难，失败就是两手空空；专心高考更稳，但985很难。你该怎么选？',
    choices: [
      {
        id: 'choice_competition_route',
        text: '走竞赛路线，博一个保送',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 9 },
            { attribute: 'mentality', change: -8 },
            { attribute: 'ambition', change: 4 },
          ],
          specialFlag: 'competition_route',
        },
        requirements: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 72 }],
        preview: '🧠+15 💗-8 🔥+8',
      },
      {
        id: 'choice_gaokao_route',
        text: '专心备战高考，稳打稳扎',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: 1 },
          ],
          specialFlag: 'gaokao_route',
        },
        preview: '🧠+8 💗+2',
      },
      {
        id: 'choice_both_routes',
        text: '两手准备，竞赛高考一起来',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 6 },
            { attribute: 'mentality', change: -10 },
            { attribute: 'constitution', change: -3 },
          ],
        },
        requirements: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 65 }],
        preview: '🧠+10 💗-10 💪-3',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 65 }],
    minAge: 15,
    maxAge: 16,
  },
  {
    id: 'high_club_choice',
    stage: 'high',
    type: 'positive',
    title: '加入哪个社团',
    description: '高一社团招募季，各社团摆摊宣传，场面热闹非凡。你手里拿着三张报名表，要从中做出选择。',
    choices: [
      {
        id: 'choice_student_union',
        text: '加入学生会，锻炼组织能力',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'ambition', change: 3 },
            { attribute: 'intelligence', change: -2 },
          ],
          resourceEffects: [{ resource: 'connections', change: 8 }],
          specialFlag: 'student_union_member',
        },
        preview: '🎭+8 🔥+5 🧠-2 🤝+8',
      },
      {
        id: 'choice_art_club',
        text: '加入文艺社团（戏剧/文学/摄影）',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: 3 },
          ],
        },
        preview: '🎭+6 💗+5',
      },
      {
        id: 'choice_sports_club',
        text: '加入体育社团，锻炼身体',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: 4 },
            { attribute: 'mentality', change: 2 },
          ],
        },
        preview: '💪+8 💗+4',
      },
      {
        id: 'choice_no_club',
        text: '不参加任何社团，全力学习',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -2 },
          ],
        },
        preview: '🧠+5 💗-2',
      },
    ],
    autoResolve: false,
    probability: 0.85,
    unique: true,
    minAge: 15,
    maxAge: 16,
  },
  {
    id: 'high_pressure_coping',
    stage: 'high',
    type: 'negative',
    title: '高压之下，我怎么撑',
    description: '高三第一次月考后，你发现自己已经连续两周睡眠不足，情绪也开始不稳定。压力像一块石头压在胸口，必须找到一个出口。',
    choices: [
      {
        id: 'choice_exercise_relieve',
        text: '每天跑步二十分钟，用运动释压',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: 3 },
            { attribute: 'mentality', change: 4 },
          ],
        },
        preview: '💪+5 💗+7',
      },
      {
        id: 'choice_talk_relieve',
        text: '和父母或老师坦诚说说自己的状态',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 4 },
            { attribute: 'charisma', change: 1 },
          ],
        },
        preview: '💗+8 🎭+3',
      },
      {
        id: 'choice_tough_it_out',
        text: '咬牙硬撑，这点苦算什么',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: -6 },
            { attribute: 'constitution', change: -3 },
          ],
        },
        preview: '🔥+5 💗-6 💪-3',
      },
      {
        id: 'choice_game_escape',
        text: '偷偷玩游戏逃避压力',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'intelligence', change: -5 },
          ],
        },
        preview: '💗+3 🧠-5',
      },
    ],
    autoResolve: false,
    probability: 0.8,
    unique: true,
    minAge: 17,
  },
  {
    id: 'high_volunteer_choice',
    stage: 'high',
    type: 'critical',
    title: '高考志愿大博弈',
    description: '高考分数已经出来了，现在要填报大学志愿。这是人生中最重要的几张表之一，选错了没有后悔药。家人、老师、同学都在给建议，但最终按下提交键的只能是你。',
    choices: [
      {
        id: 'choice_volunteer_dream',
        text: '冲刺梦校，赌一把（高风险）',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'luck', change: -3 },
          ],
          specialFlag: 'dream_school_bet',
        },
        preview: '🔥+8 🍀-3',
      },
      {
        id: 'choice_volunteer_stable',
        text: '稳妥填报，保底为主',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'ambition', change: -3 },
          ],
        },
        preview: '💗+5 🔥-3',
      },
      {
        id: 'choice_volunteer_major_first',
        text: '以专业为主，不在乎学校排名',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'intelligence', change: 1 },
          ],
          specialFlag: 'major_first',
        },
        preview: '🔥+5 🧠+3',
      },
      {
        id: 'choice_volunteer_city',
        text: '以城市为主，去大城市见世面',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 2 },
          ],
          specialFlag: 'big_city_choice',
        },
        preview: '🎭+5 🔥+4',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 17,
    maxAge: 18,
  },
  {
    id: 'high_post_gaokao_summer',
    stage: 'high',
    type: 'positive',
    title: '高考后的暑假',
    description: '高考结束！你把所有试卷、模拟题、错题本装进了一个大袋子，扔到了床底。漫长的暑假突然拥有了无限可能——你要用它做什么？',
    choices: [
      {
        id: 'choice_post_travel',
        text: '和同学来一场说走就走的旅行',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'mentality', change: 6 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [{ resource: 'money', change: -100 }],
        },
        preview: '🎭+8 💗+10 🔥+4 💰-10',
      },
      {
        id: 'choice_post_work',
        text: '去打暑假工，体验社会',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [{ resource: 'money', change: 150 }],
        },
        preview: '🎭+5 🔥+6 💰+15',
      },
      {
        id: 'choice_post_sleep',
        text: '在家躺平，把三年欠的觉补回来',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: 3 },
            { attribute: 'mentality', change: 4 },
          ],
        },
        preview: '💪+5 💗+8',
      },
      {
        id: 'choice_post_skill',
        text: '提前学习驾照或其他技能',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'intelligence', change: 1 },
          ],
        },
        preview: '🔥+5 🧠+3',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 17,
    maxAge: 18,
  },
  {
    id: 'high_classmate_conflict',
    stage: 'high',
    type: 'negative',
    title: '室友或同学矛盾',
    description: '高中寄宿，你和室友在生活习惯上产生了严重摩擦——他总是深夜开灯学习，你想早睡，双方都觉得自己没问题，气氛越来越僵。',
    choices: [
      {
        id: 'choice_conflict_talk',
        text: '找个时间认真谈，互相妥协',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [{ resource: 'connections', change: 5 }],
        },
        preview: '🎭+6 💗+4 🤝+5',
      },
      {
        id: 'choice_conflict_endure',
        text: '忍着，不想制造矛盾',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -5 },
            { attribute: 'constitution', change: -3 },
          ],
        },
        preview: '💗-5 💪-3',
      },
      {
        id: 'choice_conflict_teacher',
        text: '找老师或宿管协调',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'charisma', change: -2 },
          ],
        },
        preview: '💗+3 🎭-2',
      },
    ],
    autoResolve: false,
    probability: 0.55,
    minAge: 15,
    maxAge: 17,
  },
  {
    id: 'high_phone_confiscated',
    stage: 'high',
    type: 'negative',
    title: '手机被老师没收了',
    description: '上课玩手机被班主任当场抓获，手机没收。班主任说"期末考试后才能还"，距期末还有两个月。你感到天塌了——那些待刷的视频、还没回的消息、还没打完的游戏，都随着那部手机暂时消失了。',
    choices: [
      {
        id: 'choice_phone_accept',
        text: '接受惩罚，借此机会戒手机',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'ambition', change: 2 },
            { attribute: 'mentality', change: -2 },
          ],
        },
        preview: '🧠+7 🔥+4 💗-2',
      },
      {
        id: 'choice_phone_borrow',
        text: '偷偷借同学的手机用',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: -3 },
            { attribute: 'luck', change: -3 },
          ],
        },
        preview: '🧠-3 🍀-3',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    minAge: 15,
    maxAge: 17,
  },
  {
    id: 'high_secret_part_time',
    stage: 'high',
    type: 'neutral',
    title: '偷偷去打工',
    description: '你发现附近有一家奶茶店在招周末兼职，时薪还不错。父母如果知道肯定不允许，但你很想有自己的零花钱，也很好奇外面的世界。',
    choices: [
      {
        id: 'choice_part_time_yes',
        text: '去干！体验生活赚钱两不误',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'charisma', change: 3 },
            { attribute: 'intelligence', change: -4 },
          ],
          resourceEffects: [{ resource: 'money', change: 120 }],
          specialFlag: 'worked_in_high_school',
        },
        preview: '🔥+7 🎭+5 🧠-4 💰+12',
      },
      {
        id: 'choice_part_time_no',
        text: '算了，高考要紧，先忍忍',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'ambition', change: -2 },
          ],
        },
        preview: '🧠+4 🔥-2',
      },
      {
        id: 'choice_part_time_tell_parents',
        text: '跟父母商量，争取同意',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [{ resource: 'money', change: 80 }],
        },
        preview: '🎭+5 🔥+4 💰+8',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    unique: true,
    minAge: 16,
    maxAge: 17,
  },

  // ==================== 关键事件：高考出分 ====================
  {
    id: 'high_gaokao_result',
    stage: 'high',
    type: 'critical',
    title: '高考出分',
    description: '那个夏天的早晨，你颤抖着打开了成绩查询页面。数字跳出来的那一刻，时间仿佛凝固了。三年的苦读、无数个熬夜、父母脸上每一道担忧的皱纹……一切都在等待这个结果。你现在的分数，决定了接下来的路。',
    choices: [
      {
        id: 'choice_gaokao_top985',
        text: '分数够顶尖985！北大清华复旦冲一冲',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 6 },
            { attribute: 'ambition', change: 6 },
            { attribute: 'mentality', change: 4 },
          ],
          resourceEffects: [{ resource: 'connections', change: 15 }],
          specialFlag: 'top_985_admitted',
          stageJump: 'university',
        },
        requirements: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 75 }],
        preview: '🧠+10 🔥+10 💗+8 🤝+15',
      },
      {
        id: 'choice_gaokao_normal985',
        text: '考进普通一本，也不错了',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: 3 },
          ],
          resourceEffects: [{ resource: 'connections', change: 8 }],
          specialFlag: 'first_tier_admitted',
          stageJump: 'university',
        },
        requirements: [{ type: 'attribute', target: 'intelligence', operator: '>=', value: 50 }],
        preview: '🧠+6 🔥+5 💗+5 🤝+8',
      },
      {
        id: 'choice_gaokao_second_tier',
        text: '二本或专科，走一步看一步',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'mentality', change: -3 },
          ],
          specialFlag: 'second_tier_admitted',
          stageJump: 'university',
        },
        preview: '🔥+3 💗-3',
      },
      {
        id: 'choice_gaokao_no_college',
        text: '不上大学，直接出去闯社会',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: -5 },
          ],
          specialFlag: 'no_degree',
          stageJump: 'career',
        },
        preview: '🔥+8 🎭+5 💗-5',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 17,
    maxAge: 18,
  },
  {
    id: 'high_teacher_favorite',
    stage: 'high',
    type: 'positive',
    title: '成了老师的"心头好"',
    description: '班主任在课上特别点名表扬了你的一篇作文，说"这才叫有思想的文字"。从此你在她心里挂了号，每次出差代表班级的机会都优先考虑你。同学们开始叫你"老师的宝贝"，你用笑来掩盖内心的飘飘然。',
    choices: [],
    autoResolve: true,
    probability: 0.4,
    conditions: [{ type: 'attribute', target: 'charisma', operator: '>=', value: 58 }],
    minAge: 15,
    maxAge: 17,
  },
  {
    id: 'high_exam_cheating_temptation',
    stage: 'high',
    type: 'negative',
    title: '作弊的诱惑',
    description: '期中考试前夜，同桌偷偷发来消息："明天数学有人搞到答案，你要不要？"这张卷子权重很高，你准备得也不充分。心跳加速——要还是不要？',
    choices: [
      {
        id: 'choice_cheat_no',
        text: '拒绝，自己考自己的',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'ambition', change: 2 },
          ],
        },
        preview: '💗+5 🔥+4',
      },
      {
        id: 'choice_cheat_yes',
        text: '用了，就这一次',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -8 },
            { attribute: 'luck', change: -5 },
            { attribute: 'intelligence', change: -3 },
          ],
        },
        preview: '💗-8 🍀-5 🧠-3',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    unique: true,
    minAge: 16,
    maxAge: 17,
  },
  {
    id: 'high_parents_expectation',
    stage: 'high',
    type: 'neutral',
    title: '爸妈的"激励"方式',
    description: '爸妈得知邻居家孩子进了全市前十，连续三天在饭桌上提起此事。"你看人家……"是这段时间出现频率最高的句子。你的筷子夹菜频率慢慢下降，沉默变成了你对这个话题的标准回应。',
    choices: [
      {
        id: 'choice_parents_accept',
        text: '接受激励，把压力转化为动力',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: -3 },
          ],
        },
        preview: '🔥+6 💗-3',
      },
      {
        id: 'choice_parents_talk',
        text: '和父母坦诚说：这种比较让我很难受',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 4 },
            { attribute: 'charisma', change: 2 },
          ],
        },
        preview: '💗+7 🎭+4',
      },
      {
        id: 'choice_parents_ignore',
        text: '当耳旁风，把自己关进房间',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -4 },
            { attribute: 'ambition', change: -2 },
          ],
        },
        preview: '💗-4 🔥-2',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    minAge: 15,
    maxAge: 17,
  },
  {
    id: 'high_sick_before_exam',
    stage: 'high',
    type: 'negative',
    title: '考前病倒了',
    description: '距离期末考还有一周，你突然高烧39度，浑身酸痛。妈妈拉你去医院，诊断是流感，医生建议休息。可是你脑子里全是还没复习完的科目，在被窝里颤抖着翻笔记，妈妈把书抢走说"先睡觉"——病床上的一周是你感觉最无力的七天。',
    choices: [],
    autoResolve: true,
    probability: 0.35,
    minAge: 15,
    maxAge: 17,
  },
  {
    id: 'high_senior_final_break',
    stage: 'high',
    type: 'positive',
    title: '高三最后一个寒假',
    description: '高三上学期结束，这是高考前最后一个完整假期。学校发了一摞假期作业，爸妈让你"好好休息"但眼神里分明是"好好学习"。你只有两个选择：充电还是放电？',
    choices: [
      {
        id: 'choice_final_holiday_study',
        text: '规律作息，刷题备考，状态调整到最佳',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'ambition', change: 3 },
            { attribute: 'constitution', change: -2 },
          ],
        },
        preview: '🧠+8 🔥+5 💪-2',
      },
      {
        id: 'choice_final_holiday_rest',
        text: '适当放松，保存体力迎接高考',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: 3 },
            { attribute: 'mentality', change: 4 },
            { attribute: 'intelligence', change: -2 },
          ],
        },
        preview: '💪+5 💗+7 🧠-2',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 17,
    maxAge: 17,
  },
]
