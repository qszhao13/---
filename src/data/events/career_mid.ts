import type { GameEvent } from '../../types/game'

export const careerMidEvents: GameEvent[] = [
  {
    id: 'career_mid_track_split',
    stage: 'career_mid',
    type: 'critical',
    title: '管理岗还是技术岗',
    description: '你在公司的第八个年头，直属总监把你留到最后。会议室的玻璃映出你略显疲惫的脸，他把两份培养方案推到你面前：一份是带团队、做预算、扛指标的管理路线；另一份是负责核心系统、冲击首席专家的技术路线。窗外写字楼灯火通明，你突然意识到，这不是一次普通谈话，而是三十五岁前最关键的分岔口。',
    choices: [
      {
        id: 'choose_management_track',
        text: '接受管理培养，走向带团队的路',
        effects: {
          specialFlag: 'management_track',
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 80000 },
            { resource: 'connections', change: 12 },
          ],
        },
        preview: '收入和话语权提升，但压力也随之而来',
      },
      {
        id: 'choose_tech_track',
        text: '继续深耕技术，做不可替代的专家',
        effects: {
          specialFlag: 'tech_track',
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'ambition', change: 2 },
            { attribute: 'charisma', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 60000 },
            { resource: 'connections', change: 6 },
            { resource: 'techPoints', change: 8 },
          ],
        },
        preview: '技术壁垒更高，管理负担更少',
      },
      {
        id: 'delay_track_decision',
        text: '先不表态，再观察半年',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'mentality', change: 1 },
            { attribute: 'ambition', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 20000 },
            { resource: 'connections', change: -5 },
          ],
        },
        preview: '保留回旋空间，也可能错失窗口',
      },
    ],
    probability: 0.85,
    unique: true,
    minAge: 31,
    maxAge: 36,
  },
  {
    id: 'career_mid_office_politics_station',
    stage: 'career_mid',
    type: 'negative',
    title: '站队风波',
    description: '公司高层明面上风平浪静，私下却已分成两派。你负责的项目同时受到两位副总关注，一位让你先汇报数据，一位暗示你关键节点要先发他邮箱。茶水间里每个人都在装糊涂，但你知道，沉默本身也是一种选择。',
    choices: [
      {
        id: 'support_strong_boss',
        text: '押注更强势的一派',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'luck', change: -3 },
          ],
          resourceEffects: [
            { resource: 'money', change: 50000 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '短期获利明显，但押错了代价很大',
      },
      {
        id: 'remain_neutral_politics',
        text: '谁也不靠，专心把活做好',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 20000 },
            { resource: 'connections', change: -6 },
          ],
        },
        preview: '看似稳妥，但两边都未必把你当自己人',
      },
      {
        id: 'secretly_build_own_network',
        text: '表面低调，私下经营自己的人脉',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'intelligence', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 30000 },
            { resource: 'connections', change: 15 },
          ],
        },
        preview: '不轻易下注，把主动权握在自己手里',
      },
    ],
    probability: 0.68,
    unique: true,
    minAge: 31,
    maxAge: 39,
  },
  {
    id: 'career_mid_office_politics_sacrifice',
    stage: 'career_mid',
    type: 'negative',
    title: '背锅名单上的名字',
    description: '季度复盘会前夜，部门群里突然安静得可怕。第二天一早，你发现原本属于集体决策的失误，被悄悄整理成了一份单人责任说明，而最醒目的位置，赫然写着你的名字。你知道这不是工作问题，而是有人需要一个体面的牺牲品。',
    choices: [
      {
        id: 'take_blame_temporarily',
        text: '先把锅接下，保住位置再说',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -6 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -40000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '暂时过关，但心里会留下刺',
      },
      {
        id: 'collect_evidence_counterattack',
        text: '收集证据，在会上直接反击',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 1 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 20000 },
            { resource: 'connections', change: -8 },
          ],
        },
        preview: '赢了能翻身，输了会被彻底孤立',
      },
      {
        id: 'prepare_exit_after_politics',
        text: '不纠缠，悄悄准备离开',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -20000 },
            { resource: 'connections', change: -5 },
          ],
        },
        preview: '看清环境后抽身，也是一种成熟',
      },
    ],
    probability: 0.55,
    unique: true,
    minAge: 32,
    maxAge: 40,
  },
  {
    id: 'career_mid_team_conflict',
    stage: 'career_mid',
    type: 'neutral',
    title: '第一次真正带团队',
    description: '你手下的六个人，性格、资历、节奏完全不同。老人嫌新人太浮躁，新人嫌老人推进太慢，项目群里每天都像在打无声的仗。你原以为管理是分配任务，真正坐上这个位置才发现，最难的是让一群人愿意朝同一个方向走。',
    conditions: [
      { type: 'flag', target: 'management_track', operator: '==', value: 'true' },
    ],
    choices: [
      {
        id: 'set_clear_rules',
        text: '立规矩，流程和责任全部写清楚',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'intelligence', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 50000 },
            { resource: 'connections', change: 8 },
          ],
        },
        preview: '团队效率提高，但你会显得很强势',
      },
      {
        id: 'mediate_with_empathy',
        text: '逐个谈话，先把情绪理顺',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 30000 },
            { resource: 'connections', change: 12 },
          ],
        },
        preview: '人心稳了，凝聚力会上来',
      },
      {
        id: 'replace_troublemakers',
        text: '直接换掉最难管的人',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'charisma', change: -3 },
          ],
          resourceEffects: [
            { resource: 'money', change: 40000 },
            { resource: 'connections', change: -10 },
          ],
        },
        preview: '执行力上去了，但团队会怕你',
      },
    ],
    probability: 0.72,
    unique: true,
    minAge: 32,
    maxAge: 38,
  },
  {
    id: 'career_mid_team_underperformance',
    stage: 'career_mid',
    type: 'neutral',
    title: '团队业绩不达标',
    description: '年中考核前，系统里的数字冷冰冰地提醒你：团队完成率只有73%。上面问责，下面抱怨，所有目光最后都落到你身上。你突然明白，中层最真实的处境，就是一边被催，一边还得装作从容。',
    conditions: [
      { type: 'flag', target: 'management_track', operator: '==', value: 'true' },
    ],
    choices: [
      {
        id: 'personally_push_team',
        text: '亲自下场盯，每天追进度',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'constitution', change: -4 },
          ],
          resourceEffects: [
            { resource: 'money', change: 60000 },
            { resource: 'connections', change: 6 },
            { resource: 'energy', change: -10 },
          ],
        },
        preview: '指标可能保住，但你会被榨干',
      },
      {
        id: 'take_responsibility_and_adjust',
        text: '向上扛责，同时重排目标和资源',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 30000 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '虽然短期没爆发，但大家会更信服你',
      },
    ],
    probability: 0.66,
    unique: true,
    minAge: 33,
    maxAge: 40,
  },
  {
    id: 'career_mid_headhunter_highpay',
    stage: 'career_mid',
    type: 'positive',
    title: '猎头递来的高薪橄榄枝',
    description: '周三晚上九点，你刚走出地铁口，手机响起陌生来电。对方开口就报出你的履历，语气熟练得像早已排练过无数遍：某家独角兽愿意给你开出几乎翻倍的总包，只要你愿意尽快聊一聊。路边风很大，你却忽然有些心热。',
    choices: [
      {
        id: 'accept_headhunter_interview',
        text: '去聊，认真评估机会',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 120000 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '外部市场的认可，会让你更有底气',
      },
      {
        id: 'use_offer_to_negotiate',
        text: '拿这个机会去和现公司谈判',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'luck', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 90000 },
            { resource: 'connections', change: -5 },
          ],
        },
        preview: '谈成了是加薪，谈崩了就是摊牌',
      },
      {
        id: 'reject_and_stay_focused',
        text: '婉拒，现阶段不折腾',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'intelligence', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 20000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '保持稳定，也是在保护已有成果',
      },
    ],
    probability: 0.74,
    unique: true,
    minAge: 30,
    maxAge: 39,
  },
  {
    id: 'career_mid_headhunter_title',
    stage: 'career_mid',
    type: 'neutral',
    title: '头衔诱惑',
    description: '另一位猎头不像之前那样谈钱，而是精准地拿捏住了你这个年纪最敏感的东西：头衔。对方说，新公司愿意直接给你“高级负责人”名头，团队、预算、汇报线都更漂亮。你盯着那几个字，心里泛起一种难以否认的虚荣与渴望。',
    choices: [
      {
        id: 'take_title_upgrade',
        text: '接受头衔升级，换个平台冲一把',
        effects: {
          specialFlag: 'senior_position',
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 100000 },
            { resource: 'connections', change: 12 },
          ],
        },
        preview: '履历更好看，未来议价能力也更强',
      },
      {
        id: 'see_through_title_bubble',
        text: '不被头衔迷惑，先看业务实质',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 30000 },
            { resource: 'connections', change: 6 },
          ],
        },
        preview: '你开始学会区分虚名和真实价值',
      },
    ],
    probability: 0.61,
    unique: true,
    minAge: 32,
    maxAge: 40,
  },
  {
    id: 'career_mid_midlife_crisis_meaning',
    stage: 'career_mid',
    type: 'neutral',
    title: '突然想问这一切值不值',
    description: '某个周日深夜，你洗完澡站在阳台，楼下便利店的灯亮着，城市像一台永不停机的机器。你回想自己这些年做过的项目、熬过的夜、忍过的气，忽然生出一种陌生的空心感：工资涨了，职位高了，可你并不比二十多岁时更快乐。',
    choices: [
      {
        id: 'travel_and_reset',
        text: '给自己放个长假，出去喘口气',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 4 },
            { attribute: 'constitution', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -50000 },
            { resource: 'energy', change: 10 },
          ],
        },
        preview: '暂时离开惯性轨道，重新找回感受力',
      },
      {
        id: 'bury_in_work_again',
        text: '别多想，用工作把念头压下去',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 2 },
            { attribute: 'mentality', change: -5 },
          ],
          resourceEffects: [
            { resource: 'money', change: 60000 },
            { resource: 'energy', change: -8 },
          ],
        },
        preview: '短期更有效率，长期更容易麻木',
      },
      {
        id: 'start_therapy_or_hobby',
        text: '认真经营生活，找心理咨询或重拾爱好',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -30000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '你开始意识到，人生不能只剩 KPI',
      },
    ],
    probability: 0.7,
    unique: true,
    minAge: 33,
    maxAge: 40,
  },
  {
    id: 'career_mid_midlife_crisis_appearance',
    stage: 'career_mid',
    type: 'neutral',
    title: '镜子里的变化',
    description: '某天早上，你在公司洗手间补洗脸时，忽然看见鬓角冒出的白发和越来越明显的法令纹。年轻同事讨论新梗、新游戏、新品牌时，你能接上的越来越少。你第一次明确地意识到，自己正在从“被期待的新人”变成“必须稳定输出的中年人”。',
    choices: [
      {
        id: 'accept_and_upgrade_self',
        text: '接受年龄变化，把精力投向长期成长',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'intelligence', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 30000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '成熟感会慢慢替代对青春的执念',
      },
      {
        id: 'panic_consume_youth',
        text: '疯狂消费和健身，拼命证明自己还年轻',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: 2 },
            { attribute: 'mentality', change: -3 },
          ],
          resourceEffects: [
            { resource: 'money', change: -60000 },
            { resource: 'connections', change: 6 },
          ],
        },
        preview: '状态确实变好了，但焦虑没有真正消失',
      },
    ],
    probability: 0.57,
    unique: true,
    minAge: 34,
    maxAge: 40,
  },
  {
    id: 'career_mid_age35_anxiety',
    stage: 'career_mid',
    type: 'negative',
    title: '35岁门槛的寒意',
    description: '招聘软件上，“35岁以下优先”几个字越来越刺眼。饭局上有人调侃“互联网35岁毕业”，你嘴上笑着接梗，心里却像被针扎了一下。你开始悄悄更新简历、看行业报告，甚至会在半夜突然惊醒，担心自己是不是已经站在被替代的边缘。',
    choices: [
      {
        id: 'upgrade_skills_for_35',
        text: '系统补技能，证明自己不是可替代螺丝钉',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -40000 },
            { resource: 'techPoints', change: 6 },
          ],
        },
        preview: '焦虑转化成行动，会让你更有底气',
      },
      {
        id: 'build_side_income_for_35',
        text: '开始搭副业和被动收入，给自己留后路',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 50000 },
            { resource: 'energy', change: -8 },
          ],
        },
        preview: '压力更大，但安全感也在慢慢增加',
      },
      {
        id: 'pretend_not_to_see_35',
        text: '假装没这回事，先过一天算一天',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -6 },
            { attribute: 'ambition', change: -3 },
          ],
          resourceEffects: [
            { resource: 'money', change: -20000 },
            { resource: 'connections', change: -5 },
          ],
        },
        preview: '逃避会暂时轻松，但焦虑不会自己消失',
      },
    ],
    probability: 0.88,
    unique: true,
    minAge: 34,
    maxAge: 36,
  },
  {
    id: 'career_mid_ai_wave',
    stage: 'career_mid',
    type: 'positive',
    title: 'AI浪潮拍到你工位上',
    description: '公司年会上，老板一口气提了十几次“AI重构业务”。原本需要一个团队做三天的工作，现在被要求借助新工具当天交付。有人抱怨这是新一轮压榨，也有人兴奋地说这是二次起飞。你坐在台下，清楚地知道这不是风口新闻，而是已经吹进你饭碗里的风。',
    conditions: [
      { type: 'flag', target: 'industry_tech', operator: '==', value: 'true' },
    ],
    choices: [
      {
        id: 'embrace_ai_wave',
        text: '主动拥抱AI，成为部门转型样板',
        effects: {
          specialFlag: 'industry_ai_wave',
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'money', change: 100000 },
            { resource: 'techPoints', change: 10 },
            { resource: 'connections', change: 8 },
          ],
        },
        preview: '站上新周期的人，履历会明显更亮',
      },
      {
        id: 'cautious_observe_ai_wave',
        text: '边学边看，先别把筹码压满',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 40000 },
            { resource: 'techPoints', change: 4 },
          ],
        },
        preview: '不冒进，但也不至于被落下',
      },
    ],
    probability: 0.78,
    unique: true,
    minAge: 30,
    maxAge: 40,
  },
  {
    id: 'career_mid_new_energy_shift',
    stage: 'career_mid',
    type: 'neutral',
    title: '风口换向',
    description: '你所在行业突然开始向新能源、智能制造或所谓“下一代平台”大规模倾斜。旧业务预算被削，新业务团队疯狂扩招，朋友圈里满是“错过这波就晚了”的焦虑口号。你知道，跟风很危险，但完全不动更危险。',
    choices: [
      {
        id: 'switch_to_new_sector',
        text: '主动转到新赛道，承受阵痛换未来',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'intelligence', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 80000 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '前期很累，但有机会搭上长期红利',
      },
      {
        id: 'stay_in_old_sector_as_expert',
        text: '守住原领域，做被剩下的人里最强的一个',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 30000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '不追热点，但可能更稳也更慢',
      },
      {
        id: 'study_part_time_for_shift',
        text: '保留原岗，同时夜里补课储备转型能力',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'constitution', change: -3 },
          ],
          resourceEffects: [
            { resource: 'money', change: -20000 },
            { resource: 'techPoints', change: 6 },
          ],
        },
        preview: '最现实的选择，代价是睡眠和精力',
      },
    ],
    probability: 0.63,
    unique: true,
    minAge: 31,
    maxAge: 40,
  },
  {
    id: 'career_mid_equity_incentive',
    stage: 'career_mid',
    type: 'positive',
    title: '股权激励摆上桌',
    description: '老板把几位骨干留下，说公司准备发期权池，你的名字在第一批名单里。现金涨幅不算夸张，但协议里那串数字让人浮想联翩。签下去，等于把你未来几年和公司绑得更紧；不签，又像是亲手放过一次可能改变财富层级的机会。',
    choices: [
      {
        id: 'accept_equity_incentive',
        text: '签，押注公司未来',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'luck', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 50000 },
            { resource: 'equity', change: 8 },
          ],
        },
        preview: '现金一般，但上限被打开了',
      },
      {
        id: 'ask_for_more_cash_instead',
        text: '放弃期权，优先多拿现金',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 120000 },
            { resource: 'equity', change: -2 },
          ],
        },
        preview: '更踏实，但少了一点想象空间',
      },
      {
        id: 'split_risk_equity_and_cash',
        text: '争取一半现金一半期权',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'intelligence', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 80000 },
            { resource: 'equity', change: 4 },
          ],
        },
        preview: '进可攻退可守，是成熟职场人的谈法',
      },
    ],
    probability: 0.58,
    unique: true,
    minAge: 32,
    maxAge: 40,
  },
  {
    id: 'career_mid_cross_city_opportunity',
    stage: 'career_mid',
    type: 'neutral',
    title: '跨城调任',
    description: '总部决定在另一座一线城市设新业务中心，点名希望你过去撑起前六个月。那边平台更大、薪资更高，但也意味着重新安家、重新适应，甚至要把整个家庭拖进一场不轻松的迁徙。你盯着地图，第一次认真衡量“发展”这两个字到底有多重。',
    choices: [
      {
        id: 'accept_cross_city_move',
        text: '去，机会往往长在不舒服的地方',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'charisma', change: 1 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 110000 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '平台更大，但生活会被彻底打乱',
      },
      {
        id: 'decline_cross_city_for_family',
        text: '不去，保住现有生活秩序',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'ambition', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 20000 },
            { resource: 'connections', change: -5 },
          ],
        },
        preview: '少了一次跃迁机会，但家不会跟着折腾',
      },
    ],
    probability: 0.69,
    unique: true,
    minAge: 30,
    maxAge: 40,
  },
  {
    id: 'career_mid_international_assignment',
    stage: 'career_mid',
    type: 'positive',
    title: '海外派驻邀请',
    description: '邮件里写得很正式：公司希望你去海外分部待两年，负责当地团队和合作方对接。年包可观，履历也会漂亮很多，但语言、文化、时差、家庭分离，每一样都不是小事。你一边想象机场出发大厅，一边又想起孩子晚饭时问你什么时候能早点回家。',
    choices: [
      {
        id: 'accept_global_assignment',
        text: '接受派驻，把舞台做大',
        effects: {
          specialFlag: 'senior_position',
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'intelligence', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 150000 },
            { resource: 'connections', change: 15 },
          ],
        },
        preview: '国际履历会让你身价大涨',
      },
      {
        id: 'short_term_overseas_only',
        text: '只接受短期出差，不做长期派驻',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 70000 },
            { resource: 'connections', change: 8 },
          ],
        },
        preview: '收益少一些，但生活代价更可控',
      },
      {
        id: 'refuse_global_assignment',
        text: '拒绝，现阶段不适合离开本地生活',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'ambition', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 30000 },
            { resource: 'connections', change: -5 },
          ],
        },
        preview: '少了国际标签，但保住了稳定感',
      },
    ],
    probability: 0.52,
    unique: true,
    minAge: 32,
    maxAge: 40,
  },
  {
    id: 'career_mid_family_career_nightshift',
    stage: 'career_mid',
    type: 'negative',
    title: '家里需要你，公司也需要你',
    description: '项目上线前夜，孩子发烧，爱人打来电话时声音已经带了哭腔；同一时间，老板在群里连发三条消息，问你为什么还没到会议室。你站在停车场里，手里握着车钥匙，第一次真实地感到，人生有些题根本不存在完美答案。',
    conditions: [
      { type: 'flag', target: 'has_child', operator: '==', value: 'true' },
    ],
    choices: [
      {
        id: 'go_home_first',
        text: '先回家，孩子和家人排第一',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'charisma', change: 1 },
            { attribute: 'ambition', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -30000 },
            { resource: 'connections', change: -5 },
          ],
        },
        preview: '你不会后悔回家，但职场评价会受影响',
      },
      {
        id: 'stay_for_launch',
        text: '留在公司，把上线撑过去',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: -6 },
          ],
          resourceEffects: [
            { resource: 'money', change: 70000 },
            { resource: 'connections', change: 8 },
          ],
        },
        preview: '项目保住了，家里的失望也是真的',
      },
      {
        id: 'delegate_and_balance',
        text: '立刻分派工作，然后赶回家远程盯',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 40000 },
            { resource: 'connections', change: 6 },
          ],
        },
        preview: '不是最轻松的方案，但尽量两边都不失控',
      },
    ],
    probability: 0.73,
    unique: true,
    minAge: 31,
    maxAge: 40,
  },
  {
    id: 'career_mid_spouse_complaint',
    stage: 'career_mid',
    type: 'neutral',
    title: '伴侣的沉默越来越长',
    description: '饭桌上，爱人忽然说了一句：“这个家好像只有你工资在参与，其他都不参与。” 语气并不激烈，却比争吵更让你难受。你回想这半年，错过的纪念日、没接到的电话、一次次“这周忙完就好”的承诺，终于意识到，感情不会因为成年人的辛苦自动获得谅解。',
    conditions: [
      { type: 'flag', target: 'married', operator: '==', value: 'true' },
    ],
    choices: [
      {
        id: 'seriously_repair_marriage',
        text: '认真沟通，给家庭留出固定时间',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: 3 },
          ],
          resourceEffects: [
            { resource: 'money', change: -20000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '事业节奏会慢一点，但亲密关系能缓过来',
      },
      {
        id: 'buy_gifts_but_keep_busy',
        text: '多花钱补偿，但工作节奏不变',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'mentality', change: -3 },
          ],
          resourceEffects: [
            { resource: 'money', change: -50000 },
            { resource: 'connections', change: -5 },
          ],
        },
        preview: '看起来在弥补，本质问题却没解决',
      },
    ],
    probability: 0.67,
    unique: true,
    minAge: 30,
    maxAge: 40,
  },
  {
    id: 'career_mid_entrepreneurship_contemplation',
    stage: 'career_mid',
    type: 'critical',
    title: '创业的念头第一次具体起来',
    description: '你和两位老同事吃夜宵，聊着聊着，大家把这些年在行业里看见的痛点、客户需求、资源关系一条条摊开。原本只是抱怨，最后却慢慢拼成了一个像样的商业雏形。路边摊快收摊时，你看着手机备忘录里那份粗糙的计划书，心跳突然快了起来：也许你不是单纯想逃离打工，而是真的有机会做点自己的东西。',
    choices: [
      {
        id: 'register_company_and_start',
        text: '拉上靠谱伙伴，直接注册公司开干',
        effects: {
          specialFlag: 'considering_startup',
          stageJump: 'entrepreneur',
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -180000 },
            { resource: 'connections', change: 15 },
          ],
        },
        preview: '真正迈出那一步，人生轨道会立刻改变',
      },
      {
        id: 'validate_idea_before_resign',
        text: '先做市场验证，边上班边试产品',
        effects: {
          specialFlag: 'considering_startup',
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'intelligence', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -60000 },
            { resource: 'connections', change: 10 },
            { resource: 'energy', change: -8 },
          ],
        },
        preview: '风险小得多，但会很累',
      },
      {
        id: 'give_up_startup_idea',
        text: '把计划收起来，继续打工积累',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'ambition', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 30000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '你选择了稳，但那团火不会完全熄灭',
      },
    ],
    probability: 0.62,
    unique: true,
    minAge: 33,
    maxAge: 40,
    conditions: [
      { type: 'attribute', target: 'ambition', operator: '>=', value: 58 },
    ],
    followUpEvents: [
      { choiceId: 'register_company_and_start', eventId: 'entrepreneur_seed_round', delayYears: [0, 1], probability: 1 },
      { choiceId: 'validate_idea_before_resign', eventId: 'entrepreneur_cofounder_conflict', delayYears: [1, 2], probability: 0.7 },
      { choiceId: 'validate_idea_before_resign', eventId: 'entrepreneur_first_customer', delayYears: [1, 2], probability: 0.8 },
    ],
  },
  {
    id: 'career_mid_mentor_junior',
    stage: 'career_mid',
    type: 'positive',
    title: '你也开始带新人了',
    description: '新来的年轻人抱着电脑坐到你旁边，眼神里全是几年前的你自己。TA问的问题并不高深，却让你意识到，原来你已经积累了足够多的经验，足以成为别人职业生涯里第一个值得信任的前辈。那一刻你有点恍惚，也有点骄傲。',
    choices: [
      {
        id: 'teach_patiently',
        text: '认真带，把经验毫无保留地传下去',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 30000 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '好口碑会慢慢回到你自己身上',
      },
      {
        id: 'teach_selectively',
        text: '只教关键部分，保留核心竞争力',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 50000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '更现实，也更像职场里的生存逻辑',
      },
    ],
    probability: 0.71,
    unique: true,
    minAge: 30,
    maxAge: 40,
  },
  {
    id: 'career_mid_major_promotion',
    stage: 'career_mid',
    type: 'critical',
    title: '副总监的位子空出来了',
    description: '公司内部突然传出消息：原副总监要去新事业部，眼下这个位置很可能从内部提拔。你不是唯一候选人，但你是最被讨论的名字之一。这个级别的晋升意味着薪酬、权力、视野和未来职业天花板都会被整体抬高，可随之而来的，也是不再有退路的责任。',
    choices: [
      {
        id: 'fight_for_promotion',
        text: '全力争取，把这次机会牢牢拿住',
        effects: {
          specialFlag: 'senior_position',
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 160000 },
            { resource: 'connections', change: 15 },
          ],
        },
        preview: '上去之后，你会进入真正的核心圈层',
      },
      {
        id: 'compete_but_keep_principles',
        text: '参与竞争，但不做过线的事',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 90000 },
            { resource: 'connections', change: 8 },
          ],
        },
        preview: '结果未必最极致，但你心里会更稳',
      },
      {
        id: 'withdraw_from_promotion_race',
        text: '主动退出，把生活优先级拉回来',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'ambition', change: -4 },
          ],
          resourceEffects: [
            { resource: 'money', change: 20000 },
            { resource: 'connections', change: -5 },
          ],
        },
        preview: '少了一次跃升，但也少了很多消耗',
      },
    ],
    probability: 0.54,
    unique: true,
    minAge: 34,
    maxAge: 40,
  },
  {
    id: 'career_mid_restructure_ma',
    stage: 'career_mid',
    type: 'negative',
    title: '并购重组的通知',
    description: '邮件标题只有四个字：“组织整合说明”。你点开后，先看到的是“战略协同”，再往下翻才发现，汇报线要变、团队要并、岗位要重新评估。会议室里没人真正听领导说了什么，大家都在暗暗盘算：这次重组，自己是筹码、弃子，还是被顺便优化掉的人。',
    choices: [
      {
        id: 'embrace_restructure',
        text: '主动配合整合，争取新格局里的位置',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 50000 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '变化里藏着机会，但也要会表态会适应',
      },
      {
        id: 'protect_team_during_restructure',
        text: '优先保护自己的人，和上层反复博弈',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: -3 },
          ],
          resourceEffects: [
            { resource: 'money', change: 20000 },
            { resource: 'connections', change: 8 },
          ],
        },
        preview: '你会很累，但团队会记住你',
      },
      {
        id: 'quietly_prepare_resume_restructure',
        text: '表面配合，私下更新简历找下家',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -20000 },
            { resource: 'connections', change: 6 },
          ],
        },
        preview: '你不把命运全交给组织安排',
      },
    ],
    probability: 0.64,
    unique: true,
    minAge: 31,
    maxAge: 40,
  },
  {
    id: 'career_mid_professional_award',
    stage: 'career_mid',
    type: 'positive',
    title: '行业奖项提名',
    description: '行业大会公布提名名单时，你在会场后排愣了两秒才确认那是自己的名字。一路走来你习惯了结果导向，很少停下来回头看，可当台上的主持人念到你的项目和成果时，你忽然意识到，原来这些年并不是在白白消耗自己。',
    choices: [
      {
        id: 'publicize_award_and_network',
        text: '趁势扩大影响力，主动结识同行',
        effects: {
          specialFlag: 'senior_position',
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 80000 },
            { resource: 'connections', change: 15 },
          ],
        },
        preview: '声望一旦建立，机会会自己来敲门',
      },
      {
        id: 'stay_low_profile_after_award',
        text: '低调处理，把荣誉化成内部筹码',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 60000 },
            { resource: 'connections', change: 8 },
          ],
        },
        preview: '不喧哗，但你的分量已经被看见',
      },
    ],
    probability: 0.43,
    unique: true,
    minAge: 33,
    maxAge: 40,
  },
  {
    id: 'career_mid_health_warning',
    stage: 'career_mid',
    type: 'negative',
    title: '体检报告的红字',
    description: '年度体检报告发到邮箱，你原本只是随手一点，结果看见好几项指标被标成醒目的红色。医生说还没到严重地步，但如果继续熬夜、久坐、外卖和高压并行，下一次就未必只是“提醒”了。你把报告往下一划，忽然觉得肩颈那种熟悉的酸痛像是一种警告。',
    choices: [
      {
        id: 'start_health_rebuild',
        text: '立刻调整作息，运动体检一个都不落',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: 4 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -30000 },
            { resource: 'energy', change: 10 },
          ],
        },
        preview: '现在吃苦，是为了以后别吃更大的苦',
      },
      {
        id: 'keep_working_ignore_health',
        text: '先忙完这一阵，健康问题以后再说',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: -7 },
            { attribute: 'mentality', change: -4 },
          ],
          resourceEffects: [
            { resource: 'money', change: 50000 },
            { resource: 'energy', change: -8 },
          ],
        },
        preview: '你在透支身体，迟早要还',
      },
    ],
    probability: 0.76,
    unique: true,
    minAge: 30,
    maxAge: 40,
  },
  {
    id: 'career_mid_real_estate_investment',
    stage: 'career_mid',
    type: 'neutral',
    title: '第二套房的诱惑',
    description: '中介把一套“学区+地铁+次新”的房子吹得天花乱坠，朋友也劝你说这个年纪应该考虑资产配置了。首付不轻，但如果买对了，也许就是家庭资产再上一个台阶；如果判断失误，则可能把未来很多年的现金流都绑进一笔沉重的月供里。',
    choices: [
      {
        id: 'buy_investment_property',
        text: '下手，趁还能上车先把资产做厚',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 2 },
            { attribute: 'luck', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -200000 },
            { resource: 'assets', change: 12 },
          ],
        },
        preview: '账面资产增加了，现金流压力也同步到来',
      },
      {
        id: 'keep_cash_for_flexibility',
        text: '不追房产，把现金留在手里',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 40000 },
            { resource: 'assets', change: -2 },
          ],
        },
        preview: '灵活性更强，但也许会错过一轮上涨',
      },
      {
        id: 'invest_with_family_support',
        text: '和家人合投，分摊压力',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: -100000 },
            { resource: 'assets', change: 8 },
            { resource: 'connections', change: -5 },
          ],
        },
        preview: '门槛低了，但人情账也会变复杂',
      },
    ],
    probability: 0.59,
    unique: true,
    minAge: 32,
    maxAge: 40,
  },
  {
    id: 'career_mid_child_education_pressure',
    stage: 'career_mid',
    type: 'neutral',
    title: '孩子的教育压力',
    description: '家长群里又开始刷屏：竞赛、补课、择校、夏令营、国际路线、升学路径。你原本以为自己受够了内卷，没想到为人父母之后，卷的方向只是从自己换成了孩子。看着培训机构的报价单和孩子困得直揉眼睛的样子，你忽然不知道自己到底是在为谁争未来。',
    conditions: [
      { type: 'flag', target: 'has_child', operator: '==', value: 'true' },
    ],
    choices: [
      {
        id: 'all_in_child_education',
        text: '该报的都报，不能让孩子输在起跑线',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 2 },
            { attribute: 'mentality', change: -4 },
          ],
          resourceEffects: [
            { resource: 'money', change: -120000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '资源堆上去了，但你和孩子都更累了',
      },
      {
        id: 'respect_child_pace',
        text: '适度投入，更重视孩子的状态和兴趣',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -40000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '没那么“卷”，但家里的气氛会更舒展',
      },
      {
        id: 'seek_better_school_path',
        text: '优先研究学区和学校路线，少报低效班',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -70000 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '更讲策略，靠信息差代替一部分硬卷',
      },
    ],
    probability: 0.75,
    unique: true,
    minAge: 31,
    maxAge: 40,
  },
  {
    id: 'career_mid_tech_architecture_breakthrough',
    stage: 'career_mid',
    type: 'positive',
    title: '核心系统攻坚成功',
    description: '卡了公司多年的性能瓶颈，终于被你带头的方案打通。线上监控曲线在凌晨两点平稳下来的那一刻，会议室里所有人都长出了一口气。你盯着屏幕上的数字，觉得这些年埋头啃硬骨头的日子，终于有了一个像样的回响。',
    conditions: [
      { type: 'flag', target: 'tech_track', operator: '==', value: 'true' },
    ],
    choices: [
      {
        id: 'publish_and_share_breakthrough',
        text: '整理成果，对内对外都把影响力做出来',
        effects: {
          specialFlag: 'senior_position',
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 130000 },
            { resource: 'techPoints', change: 12 },
            { resource: 'connections', change: 10 },
          ],
        },
        preview: '技术成果一旦被行业看到，价值会倍增',
      },
      {
        id: 'keep_as_internal_advantage',
        text: '只在公司内部沉淀，稳稳拿收益',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 100000 },
            { resource: 'techPoints', change: 8 },
          ],
        },
        preview: '低调但实在，利益会更直接落到你手里',
      },
    ],
    probability: 0.47,
    unique: true,
    minAge: 33,
    maxAge: 40,
  },
  {
    id: 'career_mid_platform_fatigue',
    stage: 'career_mid',
    type: 'negative',
    title: '大厂倦怠感',
    description: '流程越来越长，汇报越来越多，真正能拍板的人越来越远。你花了一周推动的事情，最后只换来一句“先放着再看”。曾经让你兴奋的平台，如今像一台巨大的机器，你在里面很稳定，也很窒息。',
    choices: [
      {
        id: 'endure_for_stability',
        text: '忍住，平台和收入毕竟还在',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -5 },
            { attribute: 'ambition', change: -2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 60000 },
            { resource: 'connections', change: 5 },
          ],
        },
        preview: '稳定是真实的，消耗也是真实的',
      },
      {
        id: 'seek_internal_transfer',
        text: '申请内部转岗，换业务重燃状态',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 2 },
            { attribute: 'intelligence', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 30000 },
            { resource: 'connections', change: 8 },
          ],
        },
        preview: '平台不变，但你还能给自己找新战场',
      },
      {
        id: 'plan_exit_from_platform',
        text: '开始规划离开，寻找更有掌控感的环境',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: -20000 },
            { resource: 'connections', change: 6 },
          ],
        },
        preview: '不再被动熬着，至少方向掌握在自己手里',
      },
    ],
    probability: 0.65,
    unique: true,
    minAge: 33,
    maxAge: 40,
  },
  {
    id: 'career_mid_client_relationship_breakthrough',
    stage: 'career_mid',
    type: 'positive',
    title: '关键客户终于点头',
    description: '你跟了半年多的关键客户，今天在最后一轮谈判里终于松口。会议结束时，对方负责人主动伸手，说了一句“这次我们信你”。那一瞬间你知道，这不只是一个单子，而是你多年职业信誉换来的一次兑现。',
    choices: [
      {
        id: 'deepen_client_cooperation',
        text: '趁热打铁，把合作做成长期绑定',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'money', change: 140000 },
            { resource: 'connections', change: 12 },
          ],
        },
        preview: '把一次成交变成长期关系，价值远不止眼前',
      },
      {
        id: 'secure_delivery_first',
        text: '先稳交付，再慢慢扩合作',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'money', change: 90000 },
            { resource: 'connections', change: 8 },
          ],
        },
        preview: '不贪快，长期看反而更可靠',
      },
    ],
    probability: 0.49,
    unique: true,
    minAge: 32,
    maxAge: 40,
  },
]
