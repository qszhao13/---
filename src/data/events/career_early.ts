import type { GameEvent } from '../../types/game'

export const careerEarlyEvents: GameEvent[] = [
  {
    id: 'career_early_001',
    stage: 'career_early',
    type: 'critical',
    title: '毕业即分流',
    description: '校招季的最后一周，你桌上摊着五个方向的 offer。大厂给得多，但默认把人当永动机；券商写着高薪高压；街道办的编制像一张稳稳落地的船票；创业公司只有三十来人，创始人却把未来讲得像下一个独角兽；还有一家传统制造企业，稳定得像老家客厅里的实木柜子。室友说这是人生第一次大型分叉口，你盯着工资条和未来想象图，感觉自己像在选 DLC。',
    choices: [
      {
        id: 'choose_tech',
        text: '去互联网大厂，先吃技术红利',
        effects: {
          specialFlag: 'industry_tech',
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 18000 },
            { resource: 'energy', change: -8 },
            { resource: 'connections', change: 4 },
          ],
        },
        preview: '薪资高，成长快，但加班味已经飘过来了',
      },
      {
        id: 'choose_finance',
        text: '去金融行业，先把银行卡养肥',
        effects: {
          specialFlag: 'industry_finance',
          attributeEffects: [
            { attribute: 'luck', change: 1 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'money', change: 22000 },
            { resource: 'energy', change: -10 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '来钱快，人也容易被 KPI 教做人',
      },
      {
        id: 'choose_gov',
        text: '去体制内，稳定才是硬道理',
        effects: {
          specialFlag: 'industry_gov',
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 9000 },
            { resource: 'energy', change: 4 },
            { resource: 'connections', change: 3 },
          ],
        },
        preview: '节奏稳，风险低，爸妈满意度直接拉满',
      },
      {
        id: 'choose_startup',
        text: '去创业公司，赌一把上升曲线',
        effects: {
          specialFlag: 'industry_startup',
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'luck', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 12000 },
            { resource: 'energy', change: -6 },
            { resource: 'connections', change: 6 },
          ],
        },
        preview: '一切都不稳定，但故事可能很大',
      },
      {
        id: 'choose_traditional',
        text: '进传统行业，先学怎么稳稳吃饭',
        effects: {
          specialFlag: 'industry_traditional',
          attributeEffects: [
            { attribute: 'constitution', change: 1 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 11000 },
            { resource: 'energy', change: -3 },
            { resource: 'connections', change: 2 },
          ],
        },
        preview: '天花板不算高，但能把基本盘先站住',
      },
    ],
    probability: 1,
    unique: true,
    minAge: 22,
    maxAge: 23,
    followUpEvents: [
      { choiceId: 'choose_tech', eventId: 'career_mid_tech_track', delayYears: [6, 8], probability: 0.65 },
      { choiceId: 'choose_finance', eventId: 'career_mid_finance_track', delayYears: [6, 8], probability: 0.65 },
      { choiceId: 'choose_gov', eventId: 'career_mid_gov_track', delayYears: [6, 8], probability: 0.6 },
      { choiceId: 'choose_startup', eventId: 'career_mid_startup_track', delayYears: [4, 7], probability: 0.7 },
      { choiceId: 'choose_traditional', eventId: 'career_mid_industry_track', delayYears: [6, 8], probability: 0.6 },
    ],
  },
  {
    id: 'career_early_002',
    stage: 'career_early',
    type: 'neutral',
    title: '第一份工资怎么谈',
    description: 'HR 把 offer 推到你面前，笑得像开了滤镜：“这已经是应届生里很有竞争力的 package 了。” 你知道再谈可能多几千，谈崩也可能直接凉。脑子里一半是 BOSS 直聘鸡汤，一半是银行卡余额。',
    choices: [
      {
        id: 'push_salary',
        text: '拿竞品 offer 去谈，能多一分是一分',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 8000 },
            { resource: 'energy', change: -3 },
          ],
        },
        preview: '谈薪就是第一场职场实战',
      },
      {
        id: 'accept_directly',
        text: '见好就收，先上岸再说',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'money', change: 5000 }],
        },
        preview: '稳稳拿下，但少了点讨价还价的空间',
      },
    ],
    probability: 0.85,
    unique: true,
    minAge: 22,
    maxAge: 24,
  },
  {
    id: 'career_early_003',
    stage: 'career_early',
    type: 'positive',
    title: '带你的师父',
    description: '入职第三天，你被分给了一位老员工当 mentor。对方一边喝美式一边把公司流程讲得明明白白，还顺手帮你挡掉了一个锅。你突然明白，职场里遇到好师父，和新手村捡到神装差不多。',
    choices: [
      {
        id: 'learn_from_mentor',
        text: '虚心请教，先把基本功补齐',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'connections', change: 5 },
            { resource: 'energy', change: -2 },
          ],
        },
        preview: '少走弯路，成长速度明显加快',
      },
      {
        id: 'keep_distance',
        text: '保持礼貌，更多靠自己摸索',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [{ resource: 'energy', change: 1 }],
        },
        preview: '独立一些，但会多踩几个坑',
      },
    ],
    probability: 0.75,
    unique: true,
    minAge: 22,
    maxAge: 25,
  },
  {
    id: 'career_early_004',
    stage: 'career_early',
    type: 'neutral',
    title: '工位边的午饭联盟',
    description: '中午十二点，大家开始在群里接龙：“楼下黄焖鸡+1”“轻食有人拼单吗？” 你发现入职后的第一个小圈子，不是在会议室形成的，而是在电梯口和外卖架边长出来的。',
    choices: [
      {
        id: 'join_lunch_group',
        text: '主动加入，边吃边混个脸熟',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 1 }],
          resourceEffects: [
            { resource: 'connections', change: 6 },
            { resource: 'money', change: -5000 },
          ],
        },
        preview: '人脉从饭搭子开始',
      },
      {
        id: 'eat_alone',
        text: '自己吃，安静刷会儿手机',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: 3 }],
        },
        preview: '很清净，但也少了融入感',
      },
    ],
    probability: 0.8,
    unique: true,
    minAge: 22,
    maxAge: 25,
  },
  {
    id: 'career_early_005',
    stage: 'career_early',
    type: 'negative',
    title: '证书焦虑症',
    description: '朋友圈里有人晒 CFA，有人晒软考，还有人晒一堆你念不顺嘴的缩写。你盯着报名页面，感觉自己像被一群证书选手包围。都说职场前几年要“卷出壁垒”，你决定至少先卷出一个。',
    choices: [
      {
        id: 'study_for_cert',
        text: '报名硬核证书，晚上继续开第二份人生',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -12000 },
            { resource: 'energy', change: -6 },
          ],
        },
        preview: '很累，但简历会好看很多',
      },
      {
        id: 'skip_cert',
        text: '不追证书，先把手头工作做扎实',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'constitution', change: 1 },
          ],
          resourceEffects: [{ resource: 'energy', change: 3 }],
        },
        preview: '少一点焦虑，多一点睡眠',
      },
    ],
    probability: 0.65,
    unique: true,
    minAge: 22,
    maxAge: 27,
  },
  {
    id: 'career_early_006',
    stage: 'career_early',
    type: 'positive',
    title: '下班后的自学计划',
    description: '白天拧螺丝，晚上看教程，你开始过上一种很互联网的生活。B 站收藏夹里全是“零基础 30 天进阶”“看完薪资翻倍”的课程，真正难的不是找到资料，而是回家后还能把视频点开。',
    choices: [
      {
        id: 'self_study_hard',
        text: '坚持自学，周末也不躺平',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [{ resource: 'energy', change: -7 }],
        },
        preview: '技术和认知都在涨，就是黑眼圈也在涨',
      },
      {
        id: 'study_in_bursts',
        text: '佛系学习，不逼自己太狠',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: -2 }],
        },
        preview: '节奏温和，但成长没那么快',
      },
    ],
    probability: 0.75,
    unique: true,
    minAge: 22,
    maxAge: 28,
  },
  {
    id: 'career_early_007',
    stage: 'career_early',
    type: 'positive',
    title: '公司报销培训班',
    description: '部门突然放出一个培训名额，外部老师、系统课程、还能报销。全组都知道这不只是“学习机会”，更像是领导在看谁值得继续培养。你闻到了空气里的隐形竞争。',
    choices: [
      {
        id: 'grab_training',
        text: '主动争取，把机会拿下来',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'intelligence', change: 1 },
          ],
          resourceEffects: [
            { resource: 'connections', change: 4 },
            { resource: 'money', change: 6000 },
          ],
        },
        preview: '学到东西，还顺手刷了存在感',
      },
      {
        id: 'give_way_training',
        text: '把名额让给更需要的人',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'connections', change: 3 }],
        },
        preview: '短期少了机会，长期可能留下好口碑',
      },
    ],
    probability: 0.55,
    unique: true,
    minAge: 23,
    maxAge: 28,
  },
  {
    id: 'career_early_008',
    stage: 'career_early',
    type: 'positive',
    title: '第一次扛下大项目',
    description: '你负责的项目终于上线，数据居然跑得比预期还漂亮。群里一排“牛啊”，领导开会时点名表扬你，连平时不爱说话的同事都拍了拍你的肩。那一刻你觉得，前面熬过的夜好像突然有了回音。',
    choices: [
      {
        id: 'take_credit_confidently',
        text: '稳稳接住功劳，把成果讲清楚',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 15000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '赢了就要让人知道你是怎么赢的',
      },
      {
        id: 'share_credit',
        text: '把功劳分给团队，低调一点',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 2 }],
          resourceEffects: [{ resource: 'connections', change: 7 }],
        },
        preview: '少一点锋芒，多一点队友缘',
      },
    ],
    probability: 0.5,
    unique: true,
    minAge: 23,
    maxAge: 28,
    followUpEvents: [
      { choiceId: '*', eventId: 'career_mid_major_project_lead', delayYears: [5, 7], probability: 0.6 },
    ],
  },
  {
    id: 'career_early_009',
    stage: 'career_early',
    type: 'negative',
    title: '项目翻车现场',
    description: '上线半小时，报警消息像下雨一样砸进群里。老板的“谁来解释一下”比 bug 本身更有杀伤力。你盯着回滚按钮，手心全是汗，第一次体会到什么叫“成年人也会想原地消失”。',
    choices: [
      {
        id: 'own_the_failure',
        text: '主动认责，连夜把问题补上',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -8000 },
            { resource: 'energy', change: -10 },
          ],
        },
        preview: '很难受，但扛住一次就会长出一层皮',
      },
      {
        id: 'seek_team_help',
        text: '先拉团队救火，别一个人硬扛',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 1 }],
          resourceEffects: [
            { resource: 'connections', change: 4 },
            { resource: 'energy', change: -6 },
          ],
        },
        preview: '项目是团队运动，翻车也该一起扶',
      },
    ],
    probability: 0.45,
    unique: true,
    minAge: 23,
    maxAge: 28,
  },
  {
    id: 'career_early_010',
    stage: 'career_early',
    type: 'negative',
    title: '996 还是生活优先',
    description: '晚上九点，办公区还亮得像白天。有人在群里发“为梦想冲刺”，有人已经把折叠床展开。你看着家里落灰的跑鞋和没拆封的锅，突然意识到，所谓职场文化，很多时候就是公司替你决定怎么过人生。',
    choices: [
      {
        id: 'embrace_996',
        text: '跟着卷，先把履历做漂亮',
        effects: {
          specialFlag: '996_survivor',
          attributeEffects: [
            { attribute: 'ambition', change: 2 },
            { attribute: 'constitution', change: -3 },
            { attribute: 'mentality', change: -3 },
          ],
          resourceEffects: [
            { resource: 'money', change: 12000 },
            { resource: 'energy', change: -12 },
          ],
        },
        preview: '履历可能更强，身体先记你一笔',
      },
      {
        id: 'set_boundaries',
        text: '卡点下班，守住自己的生活',
        effects: {
          specialFlag: 'wlb_priority',
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'constitution', change: 1 },
          ],
          resourceEffects: [{ resource: 'energy', change: 8 }],
        },
        preview: '升得未必最快，但人会更像个人',
      },
      {
        id: 'quietly_prepare_exit',
        text: '表面配合，私下开始找下家',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'luck', change: 1 },
          ],
          resourceEffects: [
            { resource: 'energy', change: -6 },
            { resource: 'connections', change: 3 },
          ],
        },
        preview: '嘴上说收到，心里在写简历',
      },
    ],
    probability: 0.7,
    unique: true,
    minAge: 22,
    maxAge: 30,
    followUpEvents: [
      { choiceId: 'embrace_996', eventId: 'career_mid_overwork_warning', delayYears: [4, 6], probability: 0.65 },
      { choiceId: 'set_boundaries', eventId: 'career_mid_balance_dividend', delayYears: [4, 6], probability: 0.55 },
    ],
  },
  {
    id: 'career_early_011',
    stage: 'career_early',
    type: 'neutral',
    title: '拿着成绩谈加薪',
    description: '年中绩效面谈，领导一边夸你“成长很快”，一边把涨薪幅度写得像打发压岁钱。你知道这是很多打工人第一次意识到：不主动开口，公司默认你会懂事。',
    choices: [
      {
        id: 'ask_raise_directly',
        text: '摆事实讲成绩，认真争取加薪',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [{ resource: 'money', change: 10000 }],
        },
        preview: '开口才有议价空间',
      },
      {
        id: 'wait_next_cycle',
        text: '先忍一忍，再多攒点筹码',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -1 }],
          resourceEffects: [{ resource: 'energy', change: 2 }],
        },
        preview: '短期平稳，心里会有点别扭',
      },
    ],
    probability: 0.6,
    unique: true,
    minAge: 23,
    maxAge: 28,
  },
  {
    id: 'career_early_012',
    stage: 'career_early',
    type: 'neutral',
    title: '猎头突然来电',
    description: '一个陌生电话打来，对方上来就报出比你现在高 40% 的薪资。你一边假装冷静地说“方便发个 JD 吗”，一边已经在脑内算起房租、通勤、年终奖和离职时间。',
    choices: [
      {
        id: 'interview_new_role',
        text: '去聊聊，机会来了不能装看不见',
        effects: {
          attributeEffects: [
            { attribute: 'luck', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 15000 },
            { resource: 'energy', change: -4 },
          ],
        },
        preview: '可能跳出一个更好的台阶',
      },
      {
        id: 'stay_and_negotiate',
        text: '拿外部机会和现公司重新谈条件',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 2 }],
          resourceEffects: [{ resource: 'money', change: 12000 }],
        },
        preview: '不一定要跳，也可以借势抬价',
      },
      {
        id: 'ignore_hunter',
        text: '先不折腾，稳定压倒一切',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: 3 }],
        },
        preview: '少一点不确定，多一点安全感',
      },
    ],
    probability: 0.55,
    unique: true,
    minAge: 24,
    maxAge: 30,
    followUpEvents: [
      { choiceId: 'interview_new_role', eventId: 'career_mid_job_hop_payoff', delayYears: [4, 6], probability: 0.6 },
    ],
  },
  {
    id: 'career_early_013',
    stage: 'career_early',
    type: 'neutral',
    title: '做个自媒体试试',
    description: '你发现自己平时吐槽职场、分享技能、剪点生活碎片，朋友都看得挺乐。小红书、B 站、公众号轮番在你眼前闪现，仿佛都在说：来都来了，不如试试把“表达欲”变现。',
    choices: [
      {
        id: 'start_self_media',
        text: '开账号，先更三个月再说',
        effects: {
          specialFlag: 'side_hustle',
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 7000 },
            { resource: 'energy', change: -5 },
          ],
        },
        preview: '也许爆，也许只感动自己，但总算开张了',
      },
      {
        id: 'just_post_for_fun',
        text: '随缘更新，当个电子日记本',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: -1 }],
        },
        preview: '没有业绩压力，反而更轻松',
      },
    ],
    probability: 0.6,
    unique: true,
    minAge: 23,
    maxAge: 29,
    followUpEvents: [
      { choiceId: 'start_self_media', eventId: 'career_mid_content_breakthrough', delayYears: [3, 5], probability: 0.45 },
    ],
  },
  {
    id: 'career_early_014',
    stage: 'career_early',
    type: 'neutral',
    title: '接私活还是开小店',
    description: '同学来问你能不能帮做一个外包单子，表姐又劝你开个闲鱼小店卖自己的设计周边。你一瞬间有种“下班后还能再就业一次”的荒诞感，但副业的诱惑确实很真。',
    choices: [
      {
        id: 'take_freelance',
        text: '接私活，技能换现最直接',
        effects: {
          specialFlag: 'side_hustle',
          attributeEffects: [{ attribute: 'intelligence', change: 1 }],
          resourceEffects: [
            { resource: 'money', change: 10000 },
            { resource: 'energy', change: -6 },
          ],
        },
        preview: '短期来钱快，晚上基本告别休息',
      },
      {
        id: 'open_online_shop',
        text: '开个线上小店，慢慢试水',
        effects: {
          specialFlag: 'side_hustle',
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'luck', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 5000 },
            { resource: 'energy', change: -4 },
          ],
        },
        preview: '像养副本一样经营副业',
      },
      {
        id: 'decline_side_work',
        text: '算了，下班后先保命',
        effects: {
          attributeEffects: [{ attribute: 'constitution', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: 6 }],
        },
        preview: '钱包没变厚，人先活过来了',
      },
    ],
    probability: 0.55,
    unique: true,
    minAge: 23,
    maxAge: 30,
  },
  {
    id: 'career_early_015',
    stage: 'career_early',
    type: 'positive',
    title: '行业大会门票',
    description: '朋友送了你一张行业大会的票，演讲嘉宾全是平时只在公众号采访里见到的人。你背着电脑包挤进会场，突然有种自己也开始进入“这个圈子”的微妙错觉。',
    choices: [
      {
        id: 'network_actively',
        text: '主动加人、交换名片、回去跟进',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 1 }],
          resourceEffects: [
            { resource: 'connections', change: 8 },
            { resource: 'energy', change: -3 },
          ],
        },
        preview: '社恐会痛苦，但人脉会说谢谢',
      },
      {
        id: 'listen_only',
        text: '认真听分享，带走一堆笔记',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: -1 }],
        },
        preview: '信息吃满，但关系留得不多',
      },
    ],
    probability: 0.5,
    unique: true,
    minAge: 23,
    maxAge: 30,
  },
  {
    id: 'career_early_016',
    stage: 'career_early',
    type: 'neutral',
    title: '房东说要涨租',
    description: '你刚下班，房东一个语音甩过来：“附近都涨了，我这已经很良心了。” 你看着这个离公司一站地铁的小单间，突然明白成年人的“稳定”有时只是一个还能续租的合同。',
    choices: [
      {
        id: 'accept_rent_raise',
        text: '忍了，通勤省下来的命更值钱',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -1 }],
          resourceEffects: [
            { resource: 'money', change: -10000 },
            { resource: 'energy', change: 3 },
          ],
        },
        preview: '钱少了点，但生活秩序还在',
      },
      {
        id: 'move_farther',
        text: '换远一点的房子，先把预算保住',
        effects: {
          attributeEffects: [{ attribute: 'constitution', change: -1 }],
          resourceEffects: [
            { resource: 'money', change: -5000 },
            { resource: 'energy', change: -5 },
          ],
        },
        preview: '租金降了，通勤开始教育你',
      },
    ],
    probability: 0.7,
    unique: true,
    minAge: 22,
    maxAge: 29,
  },
  {
    id: 'career_early_017',
    stage: 'career_early',
    type: 'critical',
    title: '要不要上车买房',
    description: '家里人把你拉进一个叫“成家立业要抓紧”的群，开始轮番转发楼盘信息。你自己也知道，继续租房像在给别人打工，买房又像给银行签卖身契。售楼处的沙盘闪闪发光，首付数字则像一记闷棍。',
    choices: [
      {
        id: 'buy_small_home',
        text: '咬咬牙，先上车一套小户型',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -50000 },
            { resource: 'assets', change: 1 },
            { resource: 'energy', change: -4 },
          ],
        },
        preview: '有了自己的房本，也有了长期压力',
      },
      {
        id: 'keep_renting_flexibly',
        text: '继续租房，现金流先留在自己手里',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: 2 }],
        },
        preview: '灵活机动，但会继续被亲友拷问',
      },
      {
        id: 'buy_with_family_help',
        text: '让家里支援首付，先把坑位占住',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [
            { resource: 'money', change: -20000 },
            { resource: 'connections', change: -3 },
            { resource: 'assets', change: 1 },
          ],
        },
        preview: '压力轻一点，人情债重一点',
      },
    ],
    probability: 0.45,
    unique: true,
    minAge: 25,
    maxAge: 30,
    followUpEvents: [
      { choiceId: 'buy_small_home', eventId: 'career_mid_household_pressure', delayYears: [4, 6], probability: 0.6 },
      { choiceId: 'buy_with_family_help', eventId: 'career_mid_household_pressure', delayYears: [4, 6], probability: 0.55 },
    ],
  },
  {
    id: 'career_early_018',
    stage: 'career_early',
    type: 'positive',
    title: '约会软件的新消息',
    description: '你刷到一个资料还不错的人，对方开场白居然不是“在吗”，而是认真聊起了兴趣和生活。朋友说职场后谈恋爱像面试双选会，但你还是忍不住想，万一这次不是纯纯浪费妆发和地铁费呢。',
    choices: [
      {
        id: 'go_on_date',
        text: '约出来见一面，别总在屏幕里脑补',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 1 }],
          resourceEffects: [
            { resource: 'money', change: -5000 },
            { resource: 'energy', change: -1 },
          ],
        },
        preview: '可能开始故事，也可能多一个吐槽素材',
      },
      {
        id: 'stay_online_only',
        text: '先聊着，慢慢观察',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: 1 }],
        },
        preview: '更稳妥，但推进会很慢',
      },
    ],
    probability: 0.55,
    unique: true,
    minAge: 23,
    maxAge: 29,
  },
  {
    id: 'career_early_019',
    stage: 'career_early',
    type: 'neutral',
    title: '春节相亲局',
    description: '你刚坐下，七大姑八大姨已经把“工作稳定吗”“打不打算买房”“会不会做饭”一键三连发给了对面。你端着茶杯，感觉自己像被推上春晚小品现场，但对面那个人看起来居然还挺正常。',
    choices: [
      {
        id: 'take_matchmaking_seriously',
        text: '认真接触，说不定这次真能成',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [{ resource: 'money', change: -5000 }],
        },
        preview: '相亲不一定土，只是效率高得有点直接',
      },
      {
        id: 'escape_matchmaking',
        text: '礼貌结束，继续把爱情交给缘分',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: 2 }],
        },
        preview: '避免尴尬，但亲戚群会继续盯上你',
      },
    ],
    probability: 0.5,
    unique: true,
    minAge: 24,
    maxAge: 30,
  },
  {
    id: 'career_early_020',
    stage: 'career_early',
    type: 'critical',
    title: '校友会上遇见投资人',
    description: '你本来只是去蹭个校友会 buffet，结果旁边那位低调穿冲锋衣的人，居然是圈内挺有名的投资人。聊到你最近做的副业和项目时，对方明显来了兴趣，还说了一句：“有空把材料发我看看。” 你瞬间从来蹭饭的，变成了想改命的。',
    choices: [
      {
        id: 'pitch_side_project',
        text: '认真准备材料，把项目讲明白',
        effects: {
          specialFlag: 'met_investor',
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'connections', change: 10 },
            { resource: 'energy', change: -4 },
          ],
        },
        preview: '也许只是一次聊天，也许是命运开门',
      },
      {
        id: 'keep_light_contact',
        text: '先保持联系，别急着暴露底牌',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'connections', change: 6 }],
        },
        preview: '关系先留住，节奏自己掌握',
      },
      {
        id: 'miss_the_window',
        text: '客气几句就散了，回家才开始后悔',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -2 }],
          resourceEffects: [{ resource: 'energy', change: -1 }],
        },
        preview: '很多机会就是这样从指缝里滑走的',
      },
    ],
    probability: 0.35,
    unique: true,
    minAge: 24,
    maxAge: 30,
    followUpEvents: [
      { choiceId: 'pitch_side_project', eventId: 'career_mid_investor_followup', delayYears: [3, 5], probability: 0.75 },
      { choiceId: 'keep_light_contact', eventId: 'career_mid_investor_followup', delayYears: [4, 6], probability: 0.45 },
    ],
  },
  {
    id: 'career_early_021',
    stage: 'career_early',
    type: 'negative',
    title: '不舒服的玩笑',
    description: '会上有人当众拿你的性别、出身或者外貌开玩笑，旁边几个人跟着笑，像什么都没发生。你知道这不是一句“别太敏感”就能抹掉的事，只是很多人习惯把冒犯包装成职场幽默。',
    choices: [
      {
        id: 'report_harassment',
        text: '留下证据，正式向 HR 或上级反馈',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [{ resource: 'connections', change: -3 }],
        },
        preview: '维护自己，但关系一定会有震动',
      },
      {
        id: 'speak_up_on_spot',
        text: '当场指出不妥，不给对方装傻空间',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: -2 }],
        },
        preview: '短兵相接，至少你没委屈自己',
      },
      {
        id: 'leave_quietly',
        text: '先记下这笔账，考虑换环境',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'energy', change: -3 }],
        },
        preview: '伤害被吞下去，后劲往往更大',
      },
    ],
    probability: 0.35,
    unique: true,
    minAge: 22,
    maxAge: 30,
  },
  {
    id: 'career_early_022',
    stage: 'career_early',
    type: 'neutral',
    title: '第一次感受办公室政治',
    description: '你原以为开会是为了解决问题，后来发现更多是在争话语权。有人提前给领导递消息，有人当面夸你背后截胡。你第一次真正明白，“会做事”和“会在公司里活下去”不是同一门课。',
    choices: [
      {
        id: 'stay_principled',
        text: '少掺和站队，先把事做好',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: -1 }],
        },
        preview: '干净，但可能吃点暗亏',
      },
      {
        id: 'learn_politics',
        text: '观察规则，学会保护自己',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [{ resource: 'connections', change: 3 }],
        },
        preview: '不一定喜欢，但你开始看懂游戏了',
      },
    ],
    probability: 0.6,
    unique: true,
    minAge: 23,
    maxAge: 30,
  },
  {
    id: 'career_early_023',
    stage: 'career_early',
    type: 'positive',
    title: '工位边的真朋友',
    description: '你和一位同事从一起吐槽需求开始，逐渐发展成能互相 cover、一起吃夜宵、连离职打算都敢聊的关系。成年后的友情很难得，尤其是在 KPI 横飞的地方，还能遇到一个不把你当资源的人。',
    choices: [
      {
        id: 'build_friendship',
        text: '认真经营这段友情，互相照应',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [{ resource: 'connections', change: 6 }],
        },
        preview: '打工不再只是独自抗压',
      },
      {
        id: 'keep_professional',
        text: '保持友好，但不过度交心',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: 1 }],
        },
        preview: '边界感更强，关系也更稳',
      },
    ],
    probability: 0.55,
    unique: true,
    minAge: 22,
    maxAge: 30,
  },
  {
    id: 'career_early_024',
    stage: 'career_early',
    type: 'negative',
    title: '同龄人的暗战',
    description: '和你同期进来的那个人，和你能力差不多、年龄差不多、野心也差不多。每次汇报、每次绩效、每次领导一句“你们两个都不错”，空气里都会多出一点看不见的火药味。',
    choices: [
      {
        id: 'compete_openly',
        text: '那就比，结果会说明一切',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [{ resource: 'energy', change: -4 }],
        },
        preview: '冲得更狠，但心也更累',
      },
      {
        id: 'turn_rival_into_peer',
        text: '主动合作，把对抗变成互补',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'connections', change: 4 }],
        },
        preview: '同辈不一定只能互踩',
      },
    ],
    probability: 0.5,
    unique: true,
    minAge: 23,
    maxAge: 30,
  },
  {
    id: 'career_early_025',
    stage: 'career_early',
    type: 'negative',
    title: '第一次独居崩溃夜',
    description: '加班回家，冰箱里只剩半瓶可乐，洗衣机还在漏水，厕所灯泡也坏了。你蹲在出租屋里点外卖、搜教程、给爸妈发“我挺好的”，忽然觉得成年人的生活技能没有一项是自动解锁的。',
    choices: [
      {
        id: 'learn_to_handle_it',
        text: '自己修、自己收拾，硬着头皮学会',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: 1 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [{ resource: 'energy', change: -4 }],
        },
        preview: '很狼狈，但独立感也真的长出来了',
      },
      {
        id: 'throw_money_at_problem',
        text: '找保洁、找师傅、先花钱解决',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'money', change: -6000 }],
        },
        preview: '成年人解决问题的另一种方式：付款',
      },
    ],
    probability: 0.65,
    unique: true,
    minAge: 22,
    maxAge: 29,
  },
  {
    id: 'career_early_026',
    stage: 'career_early',
    type: 'negative',
    title: '情绪像被掏空了',
    description: '你开始对消息提示音过敏，对周一早晨生理性反胃，连最爱看的视频都提不起兴趣。别人还在说“年轻人抗压能力要强一点”，但你知道这已经不是简单的累，而是整个人像电量被常年榨到 1%。',
    choices: [
      {
        id: 'take_break_and_recover',
        text: '请假休整，先把人救回来',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'constitution', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -8000 },
            { resource: 'energy', change: 10 },
          ],
        },
        preview: '短期损失一点收入，长期少透支几年寿命',
      },
      {
        id: 'keep_grinding',
        text: '继续顶着，等这阵过去',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'mentality', change: -4 },
            { attribute: 'constitution', change: -2 },
          ],
          resourceEffects: [{ resource: 'energy', change: -10 }],
        },
        preview: '很多人都这样撑，但代价不会凭空消失',
      },
    ],
    probability: 0.45,
    unique: true,
    minAge: 24,
    maxAge: 30,
    followUpEvents: [
      { choiceId: 'keep_grinding', eventId: 'career_mid_burnout_reckoning', delayYears: [3, 5], probability: 0.7 },
    ],
  },
  {
    id: 'career_early_027',
    stage: 'career_early',
    type: 'neutral',
    title: '第一次认真投资',
    description: '余额宝已经无法满足你对“让钱自己工作”的幻想。基金、指数、债券、黄金，理财博主们各说各的，你打开 app 的那一刻，感觉自己不是在投资，而是在参加成年人的概率论考试。',
    choices: [
      {
        id: 'invest_conservatively',
        text: '先从稳健配置开始，别上头',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'luck', change: 1 },
          ],
          resourceEffects: [{ resource: 'money', change: 8000 }],
        },
        preview: '收益不炸裂，但睡得着',
      },
      {
        id: 'chase_hot_theme',
        text: '追热门赛道，年轻就该敢一点',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 1 }],
          resourceEffects: [{ resource: 'money', change: -10000 }],
        },
        preview: '可能赚快钱，也可能交学费',
      },
      {
        id: 'stay_in_cash',
        text: '先不投，现金在手最踏实',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
        },
        preview: '保守，但不会被市场教育',
      },
    ],
    probability: 0.6,
    unique: true,
    minAge: 23,
    maxAge: 30,
  },
  {
    id: 'career_early_028',
    stage: 'career_early',
    type: 'positive',
    title: '要不要养只小动物',
    description: '你刷到一只待领养的小猫，圆脸、炸毛、眼神写满“打工人我们互相治愈吧”。独居久了，房间里确实需要一点活物气息，但你也清楚，宠物不是毛茸茸的摆件，而是一份每天都要兑现的责任。',
    choices: [
      {
        id: 'adopt_pet',
        text: '领养回家，让日子热闹一点',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -7000 },
            { resource: 'energy', change: -2 },
          ],
        },
        preview: '多了开销，也多了下班回家的期待',
      },
      {
        id: 'foster_temporarily',
        text: '先短期寄养，看看自己能不能长期负责',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'money', change: -5000 }],
        },
        preview: '比冲动领养更稳妥一点',
      },
      {
        id: 'dont_adopt_yet',
        text: '先等等，别让喜欢变成负担',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: 1 }],
        },
        preview: '克制有时候也是负责',
      },
    ],
    probability: 0.45,
    unique: true,
    minAge: 23,
    maxAge: 30,
  },
  {
    id: 'career_early_029',
    stage: 'career_early',
    type: 'critical',
    title: '谈婚论嫁的门槛',
    description: '你和对象已经走到了“见家长、聊彩礼、看未来在哪座城”的阶段。感情是真的，现实也是真的。你突然发现，成年后的浪漫从来不是一句“我爱你”就够了，它还要过预算表、双方家庭和长期规划这一关。',
    choices: [
      {
        id: 'commit_to_marriage',
        text: '一起把问题摊开聊，认真往结婚推进',
        effects: {
          specialFlag: 'serious_relationship',
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [{ resource: 'money', change: -15000 }],
        },
        preview: '关系更进一步，也意味着更多现实考题',
      },
      {
        id: 'slow_down_marriage',
        text: '先缓一缓，别被节奏推着走',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: 2 }],
        },
        preview: '少点仓促，多点思考，但对方未必愿意等',
      },
      {
        id: 'focus_on_career_first',
        text: '先把事业盘稳，婚事以后再说',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'mentality', change: -1 },
          ],
          resourceEffects: [{ resource: 'energy', change: -1 }],
        },
        preview: '目标更清晰，但感情会承压',
      },
    ],
    probability: 0.4,
    unique: true,
    minAge: 25,
    maxAge: 30,
    followUpEvents: [
      { choiceId: 'commit_to_marriage', eventId: 'career_mid_marriage_settlement', delayYears: [2, 4], probability: 0.6 },
    ],
  },
  {
    id: 'career_early_030',
    stage: 'career_early',
    type: 'neutral',
    title: '外派机会还是熟悉城市',
    description: '公司给了你一个去新城市负责新业务的机会，头衔更好、薪资更高、故事也更像简历上的高光。但那意味着离开熟悉的朋友、房子、恋人甚至现有节奏。你站在地图前，突然发现人生并不是每一次升级都轻松。',
    choices: [
      {
        id: 'take_relocation',
        text: '去，年轻时总得赌几次成长',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 2 },
            { attribute: 'luck', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 18000 },
            { resource: 'connections', change: 5 },
            { resource: 'energy', change: -5 },
          ],
        },
        preview: '舞台更大，代价也更真实',
      },
      {
        id: 'stay_in_current_city',
        text: '留下，守住已经搭起来的生活',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'energy', change: 3 }],
        },
        preview: '少一点波动，多一点确定性',
      },
      {
        id: 'use_offer_for_promotion',
        text: '借机会和老板谈，看看能不能本地升职',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'money', change: 10000 }],
        },
        preview: '不一定要走，牌也可以拿来打',
      },
    ],
    probability: 0.4,
    unique: true,
    minAge: 25,
    maxAge: 30,
    followUpEvents: [
      { choiceId: 'take_relocation', eventId: 'career_mid_regional_lead', delayYears: [3, 5], probability: 0.55 },
      { choiceId: 'use_offer_for_promotion', eventId: 'career_mid_regional_lead', delayYears: [3, 5], probability: 0.4 },
    ],
  },
]
