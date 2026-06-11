import type { GameEvent } from '../../types/game'

export const elderEvents: GameEvent[] = [
  // 退休仪式
  {
    id: 'elder_retirement_ceremony',
    stage: 'elder',
    type: 'critical',
    title: '退休了！',
    description: '人事科发来通知："您已正式办理退休手续。" 同事们给你办了一个小小的欢送会，买了蛋糕，写了卡片。你摘下工牌的那一刻，四十年的职场生涯就此画上句号。',
    choices: [
      {
        id: 'celebrate_retirement',
        text: '感恩告别，开心迎接新生活',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 7 }, { attribute: 'constitution', change: 3 }], resourceEffects: [{ resource: 'money', change: 10000 }, { resource: 'energy', change: 15 }] },
        preview: '退休是人生新篇章的开始',
      },
      {
        id: 'reluctant_retirement',
        text: '有点不舍，感觉人生失去方向',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'ambition', change: -8 }] },
        preview: '不适应是正常的，慢慢找到新节奏',
      },
    ],
    autoResolve: false,
    probability: 1,
    unique: true,
    minAge: 60,
    maxAge: 60,
  },

  // 广场舞/太极拳
  {
    id: 'elder_square_dance',
    stage: 'elder',
    type: 'positive',
    title: '广场舞还是太极拳？',
    description: '早晨六点，楼下传来音乐声。广场舞大妈们已经排好队形，招手让你加入。另一边，打太极的老人们动作舒缓，一个头发花白的老爷爷说："来来来，包教包会。"',
    choices: [
      {
        id: 'join_square_dance',
        text: '跳广场舞！活力满满',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 3 }, { attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'connections', change: 10 }] },
        preview: '每天开心，新朋友一大把',
      },
      {
        id: 'learn_taichi',
        text: '学太极，修身养性',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 4 }, { attribute: 'mentality', change: 6 } ] },
        preview: '动静结合，身心俱佳',
      },
      {
        id: 'morning_walk',
        text: '自己散步，不凑热闹',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 1 }, { attribute: 'mentality', change: 3 }] },
        preview: '清静，但少了点乐趣',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    repeatable: true,
    minAge: 60,
    maxAge: 80,
  },

  // 带孙子
  {
    id: 'elder_babysit_grandchild',
    stage: 'elder',
    type: 'neutral',
    title: '带孙子/孙女',
    description: '儿子/女儿把孙子/孙女送过来，说："爸妈，帮我们带两年。" 小家伙眼睛大大的，笑起来像一个活宝，但哭起来声音能震碎玻璃，喂饭更是一项体力活。',
    choices: [
      {
        id: 'embrace_grandparenting',
        text: '当然！含饴弄孙，人生一大乐事',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 7 }, { attribute: 'charisma', change: 3 }, { attribute: 'constitution', change: -3 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'energy', change: -10 }] },
        preview: '辛苦但幸福，小家伙是最好的礼物',
      },
      {
        id: 'help_part_time',
        text: '帮一部分，保留自己的时间',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'energy', change: -5 }] },
        preview: '保持平衡，既帮了孩子又顾了自己',
      },
      {
        id: 'decline_babysitting',
        text: '拒绝，退休了要享受自己的生活',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'ambition', change: 1 }], resourceEffects: [{ resource: 'energy', change: 10 }] },
        preview: '有原则，但儿女可能有情绪',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    minAge: 60,
    maxAge: 75,
    conditions: [{ type: 'flag', target: 'has_child', operator: '==', value: 'true' }],
  },

  // 旅游
  {
    id: 'elder_travel',
    stage: 'elder',
    type: 'positive',
    title: '退休旅游去！',
    description: '年轻时总说"等退休了去旅游"，现在真的退休了，箱子已经拉出来了。旅行社的老年团，或者儿女带你出门，又或者和老伴两个人说走就走……',
    choices: [
      {
        id: 'overseas_senior_trip',
        text: '出国！去看看世界',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 7 }, { attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'money', change: -30000 }] },
        preview: '圆了年轻时的梦，不虚此生',
      },
      {
        id: 'domestic_senior_trip',
        text: '国内走走，慢慢看',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'money', change: -15000 }] },
        preview: '祖国大好河山，看不完',
      },
      {
        id: 'local_trips',
        text: '去附近的地方，不远行',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'constitution', change: 3 }], resourceEffects: [{ resource: 'money', change: -5000 }] },
        preview: '悠闲自在，身体也不太累',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 60,
    maxAge: 80,
  },

  // 写回忆录
  {
    id: 'elder_memoir',
    stage: 'elder',
    type: 'positive',
    title: '写回忆录',
    description: '孙子问："爷爷/奶奶，你年轻的时候是什么样的？" 你突然觉得，这一生经历了太多，如果不记下来，就真的消失了。你翻出了那个尘封已久的日记本，打开了电脑。',
    choices: [
      {
        id: 'write_memoir',
        text: '认真写，留给后代',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 6 }, { attribute: 'charisma', change: 3 }] },
        preview: '文字留住记忆，传承给后代',
      },
      {
        id: 'just_family_album',
        text: '整理相册，配上简单的说明',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 1 }] },
        preview: '图片胜千言，一样有意义',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    minAge: 65,
    maxAge: 85,
  },

  // 学智能手机
  {
    id: 'elder_learn_smartphone',
    stage: 'elder',
    type: 'neutral',
    title: '学会用智能手机',
    description: '孙子说："爷爷/奶奶，我教你玩微信！" 你第一次发语音消息，第一次发红包，结果发到了错误的人。买菜扫码付款，扫了三次才成功，后面排队的人快不耐烦了。',
    choices: [
      {
        id: 'learn_actively',
        text: '认真学，还下载了抖音',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'connections', change: 10 }] },
        preview: '数字时代不掉队，和孙辈有共同话题了',
      },
      {
        id: 'learn_basics_only',
        text: '学了基本功能，其他不用',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: 1 }] },
        preview: '够用就好，手机别太占用生活',
      },
      {
        id: 'give_up_smartphone',
        text: '算了，这玩意儿太复杂，用老人机',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 } ] },
        preview: '年纪大了，简单点就好',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    minAge: 60,
    maxAge: 75,
  },

  // 老年大学
  {
    id: 'elder_senior_university',
    stage: 'elder',
    type: 'positive',
    title: '报名老年大学',
    description: '小区公告栏上贴着老年大学的招生简章：书法班、绘画班、声乐班、摄影班……你发现自己年轻时没时间做的事，现在都可以学了，而且学费还很便宜。',
    choices: [
      {
        id: 'join_art_class',
        text: '报书法/绘画，修身养性',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'mentality', change: 6 }, { attribute: 'charisma', change: 3 }] },
        preview: '艺术让生命更有光泽',
      },
      {
        id: 'join_music_class',
        text: '学声乐/乐器，圆年轻时的梦',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'connections', change: 8 }] },
        preview: '音乐是灵魂的语言，让生活更美好',
      },
      {
        id: 'join_photography',
        text: '学摄影，记录美好时光',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'money', change: -5000 }] },
        preview: '用镜头记录世界，留住美好瞬间',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 60,
    maxAge: 80,
  },

  // 养生保健
  {
    id: 'elder_health_regimen',
    stage: 'elder',
    type: 'neutral',
    title: '养生大师附体',
    description: '广场上认识的王阿姨极力推荐一款"神奇保健品"，说吃了包治百病，连腰间盘突出都好了。另外，营养师儿子给你发来了一份科学养生指南，说那些保健品都是骗局。',
    choices: [
      {
        id: 'trust_science',
        text: '相信科学，按医生建议来',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 4 }, { attribute: 'intelligence', change: 3 }] },
        preview: '科学养生，效果虽慢但真实',
      },
      {
        id: 'buy_health_products',
        text: '买了点保健品，图个心安',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'luck', change: -2 }], resourceEffects: [{ resource: 'money', change: -15000 }] },
        preview: '可能效果有限，但心理慰藉也是慰藉',
      },
      {
        id: 'exercise_diet',
        text: '坚持锻炼 + 均衡饮食',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 7 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'energy', change: 10 }] },
        preview: '最朴素的养生，却最有效',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    repeatable: true,
    minAge: 60,
    maxAge: 80,
  },

  // 老伴去世
  {
    id: 'elder_spouse_passing',
    stage: 'elder',
    type: 'negative',
    title: '白头偕老，却先走了一个',
    description: '那个陪了你几十年的人，就这样先走了。医院的走廊里，你坐了很久很久。回家之后，发现那半边床空了，桌上还放着他/她没喝完的茶杯。',
    choices: [
      {
        id: 'grieve_with_family',
        text: '和子女一起度过这段时光',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -12 }, { attribute: 'charisma', change: 1 }], resourceEffects: [{ resource: 'connections', change: 5 }] },
        preview: '有家人陪伴，悲痛慢慢消散',
      },
      {
        id: 'live_independently',
        text: '独自承受，继续好好生活',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -15 }, { attribute: 'ambition', change: 3 }] },
        preview: '坚强地活下去，是对他/她最好的纪念',
      },
      {
        id: 'seek_companionship',
        text: '慢慢走出来，寻找晚年伴侣',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'connections', change: 8 }] },
        preview: '人生路还长，不必孤独地走',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    unique: true,
    minAge: 65,
    maxAge: 90,
    conditions: [{ type: 'flag', target: 'married', operator: '==', value: 'true' }],
  },

  // 搬进养老院
  {
    id: 'elder_nursing_home',
    stage: 'elder',
    type: 'neutral',
    title: '要不要住养老院？',
    description: '子女工作太忙，你一个人住有点不方便了。社区推荐了一家不错的养老院，环境好，但离家远。子女说想接你住在他们家，但房子不大，生活习惯也不同。',
    choices: [
      {
        id: 'choose_nursing_home',
        text: '住养老院，有专业照料',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 3 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'money', change: -20000 } ] },
        preview: '专业护理，结交新朋友，还不麻烦子女',
      },
      {
        id: 'live_with_children',
        text: '和子女住，一家人在一起',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'connections', change: 10 } ] },
        preview: '天伦之乐，但需要磨合',
      },
      {
        id: 'live_alone',
        text: '自己住，保持独立',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'ambition', change: 1 }] },
        preview: '自由自在，但要注意安全',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    minAge: 70,
    maxAge: 90,
  },

  // 人生感悟
  {
    id: 'elder_life_reflection',
    stage: 'elder',
    type: 'positive',
    title: '人生感悟',
    description: '今天晚饭后，孙子问你："人生中最重要的是什么？" 你愣了一下，然后开始讲述自己这一生的故事。窗外夕阳把天空染得橙红，屋里安静极了，只有你的声音在流淌。',
    choices: [
      {
        id: 'share_wisdom',
        text: '把人生经验和感悟倾囊相授',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 6 }, { attribute: 'intelligence', change: 3 }], resourceEffects: [{ resource: 'connections', change: 10 }] },
        preview: '智慧传承，这才是人生最大的财富',
      },
      {
        id: 'keep_to_self',
        text: '"你以后自然会懂的。"',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }] },
        preview: '有些事，只能自己去经历',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 65,
    maxAge: 95,
  },

  // 遗嘱
  {
    id: 'elder_will',
    stage: 'elder',
    type: 'neutral',
    title: '立下遗嘱',
    description: '律师说趁着思维清晰，最好把遗嘱立好。你坐在公证处的椅子上，想着自己一生积累的东西，该怎么分配……那一刻，你比任何时候都清楚地认识到人生的有限。',
    choices: [
      {
        id: 'fair_distribution',
        text: '公平分配，一碗水端平',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 3 }] },
        preview: '家和万事兴，公平才能减少纷争',
      },
      {
        id: 'donate_part',
        text: '捐一部分给慈善',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'money', change: -20000 }] },
        preview: '留给社会，这笔遗产有了更大的意义',
      },
    ],
    autoResolve: false,
    probability: 0.3,
    unique: true,
    minAge: 70,
    maxAge: 95,
  },

  // 身体衰退
  {
    id: 'elder_body_decline',
    stage: 'elder',
    type: 'negative',
    title: '身体大不如前',
    description: '腿脚不利索了，爬一层楼要歇一歇。医生说血压高、血糖也偏高，要定期复查。你坐在诊室里，听着医生的嘱咐，想起年轻时爬山如履平地的自己。',
    choices: [
      {
        id: 'follow_doctor',
        text: '严格遵医嘱，认真控制',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 3 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'money', change: -15000 }] },
        preview: '医从是延长健康生命的关键',
      },
      {
        id: 'accept_aging',
        text: '坦然接受，顺其自然',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'constitution', change: -3 }] },
        preview: '老去是生命的规律，心态好最重要',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    repeatable: true,
    minAge: 70,
    maxAge: 95,
  },

  // 老友重逢
  {
    id: 'elder_old_friends_reunion',
    stage: 'elder',
    type: 'positive',
    title: '老友重逢',
    description: '五十年没见的老同学找到了你，说想搞一次同学会。你翻出了那张黑白的班级合影，照片里每个人都还那么年轻……如今再相见，大家都白了头发，但眼神里还有当年的影子。',
    choices: [
      {
        id: 'attend_reunion',
        text: '当然去！叙叙旧',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 7 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'connections', change: 15 }] },
        preview: '时光带走容颜，带不走友情',
      },
      {
        id: 'decline_reunion',
        text: '不去，怕物是人非太感伤',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -3 }] },
        preview: '有些记忆，留在心里就好',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    repeatable: true,
    minAge: 65,
    maxAge: 90,
  },

  // 最后的愿望
  {
    id: 'elder_last_wish',
    stage: 'elder',
    type: 'critical',
    title: '最后想做的一件事',
    description: '医生说你的身体状况需要好好静养了，外出活动要减少。你躺在床上，想着还有一件事没有做完——那件你年轻时因为各种原因拖下来的事。',
    choices: [
      {
        id: 'fulfill_wish',
        text: '无论如何，一定要完成它',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 9 }, { attribute: 'ambition', change: 6 }], resourceEffects: [{ resource: 'money', change: -15000 }, { resource: 'energy', change: -10 }] },
        preview: '了无遗憾，此生圆满',
      },
      {
        id: 'accept_incompleteness',
        text: '接受遗憾，人生本来就不完整',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }] },
        preview: '释然比执念更让人自由',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    minAge: 75,
    maxAge: 100,
  },

  // 子女探望/不探望
  {
    id: 'elder_children_visit',
    stage: 'elder',
    type: 'neutral',
    title: '子女探望',
    description: '节假日到了，你等着孩子们回来。有人早早买了票，有人说工作太忙可能来不了。你看了一眼门口，想着要不要打个电话。',
    choices: [
      {
        id: 'warm_reunion',
        text: '一大家子人聚在一起，热热闹闹',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 7 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'connections', change: 10 }] },
        preview: '家的温暖，是最好的礼物',
      },
      {
        id: 'understanding',
        text: '孩子们都忙，理解他们',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'charisma', change: 1 }] },
        preview: '宽容是父母给子女最好的礼物',
      },
      {
        id: 'feel_lonely',
        text: '只有一个孩子来，有点失落',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 } ] },
        preview: '孤独是老年最难以言说的感受',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    repeatable: true,
    minAge: 60,
    maxAge: 90,
  },

  // ========== 新增可重复日常事件 ==========

  // 晨练
  {
    id: 'elder_morning_exercise',
    stage: 'elder',
    type: 'positive',
    title: '早起晨练',
    description: '天刚蒙蒙亮，你已经穿好了运动鞋。小区的晨练队伍越来越壮大，有人打拳，有人慢跑，有人拿着收音机听评书。空气清新，鸟叫声此起彼伏。',
    choices: [
      {
        id: 'morning_jog',
        text: '慢跑两圈，出一身汗',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 3 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'energy', change: 5 }] },
      },
      {
        id: 'morning_chat',
        text: '边走边和邻居聊天',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'connections', change: 5 }] },
      },
    ],
    autoResolve: false,
    probability: 0.5,
    repeatable: true,
    minAge: 60,
    maxAge: 95,
  },

  // 看病就医
  {
    id: 'elder_hospital_visit',
    stage: 'elder',
    type: 'negative',
    title: '又到了体检的日子',
    description: '社区医院来电话说该做年度体检了。排了一上午的队，抽血、量血压、做B超……医生看着报告单，表情有点严肃。',
    choices: [
      {
        id: 'health_good',
        text: '还好，指标基本正常',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'money', change: -5000 }] },
      },
      {
        id: 'health_minor_issue',
        text: '有几项不太好，需要吃药调理',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -3 }, { attribute: 'mentality', change: -3 }], resourceEffects: [{ resource: 'money', change: -15000 }] },
      },
      {
        id: 'health_exercise_more',
        text: '医生建议多运动，少吃油腻',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 3 }, { attribute: 'intelligence', change: 1 }], resourceEffects: [{ resource: 'money', change: -8000 }] },
      },
    ],
    autoResolve: false,
    probability: 0.5,
    repeatable: true,
    minAge: 60,
    maxAge: 95,
  },

  // 棋牌活动
  {
    id: 'elder_chess_cards',
    stage: 'elder',
    type: 'positive',
    title: '棋牌桌上的快乐',
    description: '老张又在楼下喊了："三缺一！快下来！" 象棋、麻将、斗地主——你们这帮老伙计，十年如一日地在小区凉亭里摆阵。输赢不重要，重要的是热闹。',
    choices: [
      {
        id: 'play_mahjong',
        text: '来一局麻将，手气不错',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: 4 }, { attribute: 'luck', change: 1 }], resourceEffects: [{ resource: 'connections', change: 5 }] },
      },
      {
        id: 'play_chess',
        text: '下盘象棋，动动脑子',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 3 }] },
      },
      {
        id: 'just_watch',
        text: '在旁边看着，支支招',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'charisma', change: 1 }] },
      },
    ],
    autoResolve: false,
    probability: 0.5,
    repeatable: true,
    minAge: 60,
    maxAge: 95,
  },

  // 养花种菜
  {
    id: 'elder_gardening',
    stage: 'elder',
    type: 'positive',
    title: '阳台上的小菜园',
    description: '退休后你在阳台上种了几盆花，后来越种越多——番茄、辣椒、小葱、薄荷。今天早上发现番茄红了，黄瓜也能摘了。邻居路过闻到花香，羡慕地看了一眼。',
    choices: [
      {
        id: 'share_harvest',
        text: '摘了些送给邻居',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'connections', change: 5 }] },
      },
      {
        id: 'cook_harvest',
        text: '今晚加菜，自己种的就是香',
        effects: { attributeEffects: [{ attribute: 'constitution', change: 1 }, { attribute: 'mentality', change: 4 }] },
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    minAge: 60,
    maxAge: 90,
  },

  // 公园偶遇
  {
    id: 'elder_park_encounter',
    stage: 'elder',
    type: 'neutral',
    title: '公园里的偶遇',
    description: '午后在公园散步，一位面善的老人走过来打招呼："你是不是以前在XX厂上过班？"你仔细一看，竟然是几十年没联系的老同事。世界真小。',
    choices: [
      {
        id: 'catch_up',
        text: '坐下来聊了一下午',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'charisma', change: 3 }], resourceEffects: [{ resource: 'connections', change: 8 }] },
      },
      {
        id: 'exchange_contact',
        text: '交换了电话号码，改天约',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: 1 }], resourceEffects: [{ resource: 'connections', change: 5 }] },
      },
    ],
    autoResolve: false,
    probability: 0.35,
    repeatable: true,
    minAge: 60,
    maxAge: 90,
  },

  // 追剧/看新闻
  {
    id: 'elder_watching_tv',
    stage: 'elder',
    type: 'neutral',
    title: '电视前的时光',
    description: '晚饭后，你窝在沙发里，遥控器在手里换来换去。新闻联播结束后，是新出的谍战剧，隔壁老太太推荐的，说特别好看。',
    choices: [
      {
        id: 'watch_drama',
        text: '追剧追到半夜，停不下来',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }, { attribute: 'constitution', change: -2 }] },
      },
      {
        id: 'watch_news',
        text: '看完新闻就睡了，规律作息',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'constitution', change: 1 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 60,
    maxAge: 95,
  },

  // 给晚辈发红包
  {
    id: 'elder_red_envelope',
    stage: 'elder',
    type: 'positive',
    title: '发红包的快乐',
    description: '又到了家里小辈过生日的时候，微信响个不停。孙子发来一条语音："爷爷/奶奶，谢谢红包！"虽然花了钱，但听到这声谢谢，心里比蜜还甜。',
    choices: [
      {
        id: 'generous_gift',
        text: '大方一点，小辈们高兴就好',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 4 }], resourceEffects: [{ resource: 'money', change: -10000 }, { resource: 'connections', change: 5 }] },
      },
      {
        id: 'modest_gift',
        text: '意思一下，心意到了就行',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: -3000 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 60,
    maxAge: 95,
  },

  // 社区志愿者
  {
    id: 'elder_volunteer',
    stage: 'elder',
    type: 'positive',
    title: '社区志愿者',
    description: '社区招募退休志愿者，帮忙维持交通秩序、辅导小学生作业、看望独居老人。你觉得退休了也不能闲着，做点有意义的事挺好。',
    choices: [
      {
        id: 'join_volunteer',
        text: '报名参加，发挥余热',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 6 }, { attribute: 'ambition', change: 3 }], resourceEffects: [{ resource: 'connections', change: 10 }] },
      },
      {
        id: 'occasional_help',
        text: '偶尔帮帮忙，不固定参加',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 1 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'connections', change: 3 }] },
      },
    ],
    autoResolve: false,
    probability: 0.35,
    repeatable: true,
    minAge: 60,
    maxAge: 80,
  },

  // 整理旧物
  {
    id: 'elder_sort_old_things',
    stage: 'elder',
    type: 'neutral',
    title: '翻出了旧物件',
    description: '收拾柜子的时候，翻出了一个落灰的盒子。打开一看——里面是年轻时的日记、泛黄的老照片、一封没寄出去的信。时光仿佛倒流了几十年。',
    choices: [
      {
        id: 'reminisce',
        text: '坐下来慢慢翻看，回忆涌上心头',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'intelligence', change: 1 }] },
      },
      {
        id: 'show_family',
        text: '拿给家人看，讲讲当年的故事',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'connections', change: 3 }] },
      },
      {
        id: 'pack_away',
        text: '装回去，有些记忆放在心里就好',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }] },
      },
    ],
    autoResolve: false,
    probability: 0.35,
    repeatable: true,
    minAge: 60,
    maxAge: 95,
  },

  // 邻居关系
  {
    id: 'elder_neighbor',
    stage: 'elder',
    type: 'neutral',
    title: '邻里之间',
    description: '楼上装修噪音太大，楼下漏水找上门，隔壁阿姨送来了自己包的饺子。退休后跟邻居打交道的时间比上班时多多了——住了这么多年，大家渐渐成了一家人。',
    choices: [
      {
        id: 'friendly_neighbor',
        text: '热情回礼，关系处得很好',
        effects: { attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'connections', change: 8 }] },
      },
      {
        id: 'keep_distance',
        text: '客气但保持距离，不太喜欢太亲近',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 60,
    maxAge: 95,
  },

  // 失眠
  {
    id: 'elder_insomnia',
    stage: 'elder',
    type: 'negative',
    title: '又失眠了',
    description: '凌晨三点，你又醒了。翻来覆去睡不着，起来倒了杯水，站在窗前看外面漆黑的夜。年纪大了，觉少了，有时候脑子里会不自觉地想东想西。',
    choices: [
      {
        id: 'read_book',
        text: '看会儿书，等困意来',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'constitution', change: -2 }] },
      },
      {
        id: 'listen_radio',
        text: '听收音机，慢慢放松',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }, { attribute: 'constitution', change: -2 }] },
      },
      {
        id: 'sleeping_pills',
        text: '吃了一片安眠药',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -3 }, { attribute: 'mentality', change: 1 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 65,
    maxAge: 95,
  },

  // 买菜
  {
    id: 'elder_grocery_shopping',
    stage: 'elder',
    type: 'neutral',
    title: '菜市场的烟火气',
    description: '每天早上去菜市场转一圈，是退休后雷打不动的习惯。跟卖菜的大姐已经很熟了，她总会多抓一把葱。今天西红柿特别新鲜，黄瓜带着刺。',
    choices: [
      {
        id: 'buy_carefully',
        text: '精挑细选，货比三家',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'constitution', change: 1 }], resourceEffects: [{ resource: 'money', change: -2000 }] },
      },
      {
        id: 'buy_generously',
        text: '看啥都新鲜，买了一大堆',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 3 }], resourceEffects: [{ resource: 'money', change: -5000 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    minAge: 60,
    maxAge: 90,
  },
  {
    id: 'elder_fall_down',
    stage: 'elder',
    type: 'negative',
    title: '不小心摔了一跤',
    description: '早上出门买菜，脚下一滑重重摔在地上。年轻时摔一跤拍拍灰就站起来了，现在却疼得半天起不了身。路人帮忙叫了救护车，在医院拍片发现髋骨有裂纹，医生说至少要静养三个月。',
    choices: [
      {
        id: 'careful_recovery',
        text: '老老实实养伤',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -8 }, { attribute: 'mentality', change: -3 }], resourceEffects: [{ resource: 'money', change: -15000 }] },
      },
      {
        id: 'rush_recovery',
        text: '不想麻烦子女，早点出院',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -12 }, { attribute: 'ambition', change: -2 }], resourceEffects: [{ resource: 'money', change: -5000 }] },
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    cooldown: 5,
    minAge: 65,
    conditions: [{ type: 'attribute', target: 'constitution', operator: '<', value: 40 }],
  },
  {
    id: 'elder_chronic_disease',
    stage: 'elder',
    type: 'negative',
    title: '体检查出慢性病',
    description: '例行体检的报告出来了，血压、血糖、血脂三项都亮了红灯。医生表情严肃地说需要长期服药控制，以后的饮食也要严格忌口。你看着那张写满指标的报告单，突然意识到自己真的老了。',
    choices: [
      {
        id: 'follow_doctor',
        text: '严格遵医嘱，按时吃药',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -5 }, { attribute: 'mentality', change: -2 }], resourceEffects: [{ resource: 'money', change: -8000 }] },
      },
      {
        id: 'ignore_disease',
        text: '不想吃那么多药，顺其自然吧',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -8 }] },
      },
    ],
    autoResolve: false,
    probability: 0.5,
    repeatable: true,
    cooldown: 4,
    minAge: 65,
  },
  {
    id: 'elder_memory_decline',
    stage: 'elder',
    type: 'negative',
    title: '记忆力大不如前',
    description: '出门忘带钥匙，炉子上烧着水忘了关火，刚说过的话转头就忘。有一次在超市结账，怎么也想不起来密码，后面排队的人不耐烦地催促，你站在那里手足无措。',
    choices: [
      {
        id: 'brain_exercise',
        text: '每天做脑力训练，读书看报',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: -5 }, { attribute: 'mentality', change: -2 }] },
      },
    ],
    autoResolve: true,
    probability: 0.5,
    repeatable: true,
    cooldown: 3,
    minAge: 70,
  },
  {
    id: 'elder_spouse_death',
    stage: 'elder',
    type: 'critical',
    title: '老伴走了',
    description: '那个陪你走过大半辈子的人，就这样安静地走了。葬礼上你没有哭，回到家看着空荡荡的另一半床铺，才终于崩溃。接下来的日子里，你总是习惯性地做两个人的饭、说"我们"，然后猛然想起，已经没有"我们"了。',
    choices: [
      {
        id: 'grieve_with_family',
        text: '跟子女待在一起',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -15 }, { attribute: 'charisma', change: -3 }] },
      },
      {
        id: 'grieve_alone',
        text: '一个人慢慢消化',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -20 }, { attribute: 'charisma', change: -5 }, { attribute: 'constitution', change: -3 }] },
      },
    ],
    autoResolve: false,
    probability: 0.6,
    unique: true,
    minAge: 70,
    conditions: [{ type: 'flag', target: 'married', operator: '==', value: 'true' }],
  },
  {
    id: 'elder_children_away',
    stage: 'elder',
    type: 'negative',
    title: '子女都在外地',
    description: '打电话过去，那边嘈杂的背景音里传来一句"爸/妈我在忙，晚点再打给你"，然后挂了。你拿着手机坐在沙发上，电视开着却什么也没看进去。冰箱里还是昨天剩的菜，一个人吃不了多少。',
    choices: [
      {
        id: 'find_social',
        text: '多参加社区活动，找找伴',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -5 }, { attribute: 'charisma', change: 1 }] },
      },
      {
        id: 'accept_lonely',
        text: '习惯就好了',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -10 }] },
      },
    ],
    autoResolve: false,
    probability: 0.55,
    repeatable: true,
    cooldown: 4,
    minAge: 65,
    conditions: [{ type: 'flag', target: 'has_child', operator: '==', value: 'true' }],
  },
  {
    id: 'elder_hearing_loss',
    stage: 'elder',
    type: 'negative',
    title: '耳朵越来越不好使了',
    description: '跟人说话总是要问"你说什么？"别人渐渐不愿意跟你聊了，嫌费劲。去配了个助听器，三千多块钱，戴上之后世界又有了声音，但总觉得不太一样了。',
    choices: [
      {
        id: 'buy_hearing_aid',
        text: '配个好点的助听器',
        effects: { attributeEffects: [{ attribute: 'charisma', change: -3 }, { attribute: 'intelligence', change: -2 }], resourceEffects: [{ resource: 'money', change: -5000 }] },
      },
    ],
    autoResolve: true,
    probability: 0.5,
    unique: true,
    minAge: 68,
  },
  {
    id: 'elder_health_scam',
    stage: 'elder',
    type: 'negative',
    title: '买了一堆保健品',
    description: '小区门口的"健康讲座"上，穿白大褂的人说得头头是道，还免费量了血压、送了鸡蛋。你被"科学数据"和"限时优惠"说动了，一口气买了大几千块钱的保健品。子女知道后又气又心疼，你觉得委屈——明明是为了健康才买的。',
    choices: [
      {
        id: 'realize_scam',
        text: '想通了，以后不买了',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: -3 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: -8000 }] },
      },
      {
        id: 'keep_buying',
        text: '觉得有效果，继续买',
        effects: { attributeEffects: [{ attribute: 'intelligence', change: -5 }], resourceEffects: [{ resource: 'money', change: -20000 }] },
      },
    ],
    autoResolve: false,
    probability: 0.35,
    repeatable: true,
    cooldown: 5,
    minAge: 65,
    conditions: [{ type: 'attribute', target: 'intelligence', operator: '<', value: 50 }],
  },
  {
    id: 'elder_lonely_night',
    stage: 'elder',
    type: 'negative',
    title: '独居的漫漫长夜',
    description: '半夜两点醒来，房间安静得只听见钟摆的声音。你想找个人说说话，翻遍通讯录却不知道该打给谁——这个点打扰谁都不好。你起来喝了杯水，又躺回去，盯着天花板等天亮。这样的夜晚越来越多了。',
    choices: [
      {
        id: 'endure_lonely',
        text: '忍着吧，天总会亮的',
        effects: { attributeEffects: [{ attribute: 'mentality', change: -12 }, { attribute: 'constitution', change: -2 }] },
      },
    ],
    autoResolve: true,
    probability: 0.5,
    repeatable: true,
    cooldown: 3,
    minAge: 75,
    conditions: [{ type: 'flag', target: 'married', operator: '!=', value: 'true' }],
  },
  {
    id: 'elder_fall_hospital',
    stage: 'elder',
    type: 'critical',
    title: '摔倒骨折住院',
    description: '浴室地板湿滑，你脚下一滑整个人摔倒在地，髋骨骨折。救护车来的时候你疼得说不出话。医生说要做手术，术后需要卧床休养至少半年。躺在病床上，你第一次觉得自己可能真的"老"了。',
    choices: [
      {
        id: 'surgery',
        text: '积极配合手术治疗',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -10 }, { attribute: 'mentality', change: -5 }], resourceEffects: [{ resource: 'money', change: -50000 }] },
      },
      {
        id: 'conservative',
        text: '保守治疗，不想挨那一刀',
        effects: { attributeEffects: [{ attribute: 'constitution', change: -15 }, { attribute: 'mentality', change: -8 }], resourceEffects: [{ resource: 'money', change: -30000 }] },
      },
    ],
    autoResolve: false,
    probability: 0.4,
    unique: true,
    minAge: 75,
    conditions: [{ type: 'attribute', target: 'constitution', operator: '<', value: 30 }],
  },
  {
    id: 'elder_peaceful_end',
    stage: 'elder',
    type: 'positive',
    title: '安详的午后',
    description: '阳光透过窗帘洒在摇椅上，你半眯着眼翻看相册。照片里的人有些已经不在了，但那些笑容还是那么鲜活。你合上相册，闭上眼睛，嘴角微微上扬。不管这辈子怎么样，此刻是平静的。',
    choices: [
      {
        id: 'peace',
        text: '这辈子，也算值了',
        effects: { attributeEffects: [{ attribute: 'mentality', change: 1 }] },
      },
    ],
    autoResolve: true,
    probability: 0.5,
    unique: true,
    minAge: 85,
  },
]
