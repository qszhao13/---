import type { GameEvent } from '../../types/game'

export const spacePioneerEvents: GameEvent[] = [
  // 1. 入场事件：建立太空基地
  {
    id: 'space_pioneer_001',
    stage: 'space_pioneer',
    type: 'critical',
    title: '太空纪元的黎明',
    description: '你站在近地轨道空间站的观景窗前，蓝色星球在脚下缓缓旋转。多年来的筹备终于到了决定性时刻——你的太空事业即将正式起航。第一枚重型运载火箭已在发射台就位，目的地：月球。你深吸一口气，在指挥官日志上签下了自己的名字。从这一刻起，人类文明将由你的双手推向群星之间。',
    choices: [
      {
        id: 'establish_space_base',
        text: '启动"天穹计划"，正式建立太空开拓基地',
        effects: {
          specialFlag: 'space_base',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'influence', change: 10 }, { resource: 'assets', change: -200 }],
        },
        preview: '你的名字将与"太空时代"永远绑定在一起',
      },
    ],
    autoResolve: false,
    probability: 1.0,
    unique: true,
  },

  // 2. 月球基地建设（采矿/研究/殖民三选一）
  {
    id: 'space_pioneer_002',
    stage: 'space_pioneer',
    type: 'critical',
    title: '月球基地蓝图',
    description: '第一批无人探测器已在月球南极艾特肯盆地着陆，传回的数据令人振奋：氦-3储量远超预期，永久阴影区的冰层足以支撑大规模殖民。工程团队摊开三套方案，各有千秋。月球将成为你太空帝国的第一块基石——但它应该以什么身份屹立在真空之中？',
    choices: [
      {
        id: 'moon_mining',
        text: '建设月球采矿基地，开采氦-3和稀有矿物',
        effects: {
          specialFlag: 'build_base_moon_mining',
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'minerals', change: 20 }, { resource: 'assets', change: -150 }, { resource: 'techPoints', change: 5 }],
        },
        preview: '月球矿藏将成为太空工业的血液',
      },
      {
        id: 'moon_research',
        text: '建设月球科研基地，利用真空和低重力进行前沿实验',
        effects: {
          specialFlag: 'build_base_moon_research',
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 20 }, { resource: 'assets', change: -180 }],
        },
        preview: '月球实验室将催生改变文明的发现',
      },
      {
        id: 'moon_colony',
        text: '建设月球殖民基地，让人类在另一个天体扎根',
        effects: {
          specialFlag: 'build_base_moon_colony',
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'population', change: 5 }, { resource: 'assets', change: -200 }, { resource: 'colonies', change: 1 }],
        },
        preview: '月球将成为人类的第二个家园',
      },
    ],
    autoResolve: false,
    probability: 0.9,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 3. 火星第一批殖民者
  {
    id: 'space_pioneer_003',
    stage: 'space_pioneer',
    type: 'critical',
    title: '火星第一批殖民者',
    description: '经过九个月的星际航行，你的殖民飞船"新曙光号"终于进入火星轨道。透过舷窗，锈红色的荒原一望无际，远处的奥林匹斯山在地平线上投下巨大的阴影。三百名志愿者将成为火星上的第一批永久居民。着陆点已选定在赫拉斯平原，那里地下水冰储量丰富。你站在指挥舱里，准备下达历史性的着陆指令。',
    choices: [
      {
        id: 'mars_colony_establish',
        text: '执行着陆程序，建立"火星第一城"',
        effects: {
          specialFlag: 'build_base_mars_colony',
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'colonies', change: 1 }, { resource: 'population', change: 3 }, { resource: 'assets', change: -300 }, { resource: 'influence', change: 15 }],
        },
        preview: '人类文明正式成为多行星物种',
      },
      {
        id: 'mars_research_first',
        text: '先建立科研前哨站，积累数据后再大规模殖民',
        effects: {
          specialFlag: 'build_base_mars_research',
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'assets', change: -200 }, { resource: 'influence', change: 8 }],
        },
        preview: '稳扎稳打，科学先行',
      },
    ],
    autoResolve: false,
    probability: 0.85,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 4. 太空电梯建设
  {
    id: 'space_pioneer_004',
    stage: 'space_pioneer',
    type: 'positive',
    title: '太空电梯工程',
    description: '碳纳米管技术终于成熟到可以大规模量产。你的材料科学团队兴奋地报告：我们可以建造太空电梯了。这根从赤道伸向地球同步轨道的天梯，将彻底改变人类进入太空的方式——运输成本降低到火箭的千分之一。但工程规模史无前例，36000公里的缆绳、轨道平衡站、地面锚定城市，每一项都是人类工程史的极限挑战。',
    choices: [
      {
        id: 'build_elevator_pacific',
        text: '在太平洋赤道岛屿动工，同时建设配套航天港',
        effects: {
          specialFlag: 'space_elevator',
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'assets', change: -350 }, { resource: 'influence', change: 12 }],
        },
        preview: '天梯贯通之日，太空将不再是特权阶层的专属',
      },
      {
        id: 'delay_elevator',
        text: '技术尚有风险，继续完善材料强度再动工',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }],
        },
        preview: '审慎的选择，但竞争对手不会等你',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 5. 近地小行星采矿权
  {
    id: 'space_pioneer_005',
    stage: 'space_pioneer',
    type: 'positive',
    title: '近地小行星采矿权之争',
    description: '编号2024-XR7的近地小行星被证实含有价值数万亿的铂族金属。联合国太空事务委员会召开紧急会议，讨论太空矿产的归属问题。你的探测器最先到达该小行星，按照"先到先得"的太空惯例，你拥有优先开采权——但多个国家和企业联合提出异议，声称太空资源应属于全人类。',
    choices: [
      {
        id: 'claim_exclusive_rights',
        text: '坚持优先开采权，以实力说话',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'charisma', change: -5 }],
          resourceEffects: [{ resource: 'minerals', change: 25 }, { resource: 'assets', change: 200 }, { resource: 'influence', change: -5 }],
        },
        preview: '矿藏是你的，但也树立了不少敌人',
      },
      {
        id: 'share_mining_rights',
        text: '提出合作开发方案，按投资比例分配收益',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'minerals', change: 12 }, { resource: 'influence', change: 10 }, { resource: 'assets', change: 80 }],
        },
        preview: '合作共赢，但利润被摊薄了',
      },
      {
        id: 'donate_to_un',
        text: '将开采权捐赠给联合国太空开发基金',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 9 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 20 }],
        },
        preview: '你成为太空时代的道德标杆',
      },
    ],
    autoResolve: false,
    probability: 0.65,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 6. 太空旅游商业化
  {
    id: 'space_pioneer_006',
    stage: 'space_pioneer',
    type: 'positive',
    title: '太空旅游商业化',
    description: '你的近地轨道空间站已经运营稳定，商务团队提出了一个大胆的计划：开放太空旅游。每位游客支付两百万美元，可以在空间站住三天，体验失重、观赏地球全貌、进行太空漫步。第一批报名名单已经排到了三年后。但安全团队提出了严重担忧：旅游客的体能和心理素质参差不齐，万一出事故，整个太空产业的公众形象都会受损。',
    choices: [
      {
        id: 'open_space_tourism',
        text: '全面开放太空旅游，配备专业陪护团队',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'ambition', change: 1 }],
          resourceEffects: [{ resource: 'assets', change: 150 }, { resource: 'influence', change: 8 }, { resource: 'money', change: 50 }],
        },
        preview: '太空不再是宇航员的专利，普通人也能触摸星空',
      },
      {
        id: 'limited_tourism',
        text: '严格筛选游客，只接受身体素质合格者',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'assets', change: 80 }, { resource: 'money', change: 30 }],
        },
        preview: '安全第一，品牌口碑无价',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 7. 太空生活适应——低重力
  {
    id: 'space_pioneer_007',
    stage: 'space_pioneer',
    type: 'neutral',
    title: '低重力适应症',
    description: '在月球基地生活了半年的工程师们开始出现健康问题：骨密度下降、肌肉萎缩、前庭系统紊乱。医疗团队报告，长期低重力环境对人体的影响比地面模拟实验预估的更严重。你必须在继续扩张和保障人员健康之间找到平衡。',
    choices: [
      {
        id: 'rotation_system',
        text: '实施轮换制度，每人在低重力环境最多工作6个月',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'assets', change: -80 }, { resource: 'population', change: -1 }],
        },
        preview: '人员流动增加了成本，但保住了团队健康',
      },
      {
        id: 'artificial_gravity_research',
        text: '加大人工重力技术研发投入',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 12 }, { resource: 'assets', change: -120 }],
        },
        preview: '如果成功，将彻底解决太空长居的核心难题',
      },
      {
        id: 'gene_adaptation',
        text: '启动基因适应性改造计划',
        effects: {
          specialFlag: 'space_gene_mod',
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'assets', change: -100 }],
        },
        preview: '改造人类基因以适应太空——你正在触碰造物主的领域',
      },
    ],
    autoResolve: false,
    probability: 0.7,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 8. 辐射防护危机
  {
    id: 'space_pioneer_008',
    stage: 'space_pioneer',
    type: 'negative',
    title: '太阳粒子风暴警报',
    description: '太阳监测卫星发出最高级别警报：一场X级太阳耀斑正向内太阳系席卷而来。高能粒子流将在48小时后抵达月球和近地轨道，你的基地防护层只能抵御M级以下的辐射。基地里有上百名工作人员，紧急撤离需要72小时——时间不够了。',
    choices: [
      {
        id: 'underground_shelter',
        text: '全员撤入地下掩体，关闭所有外部设施',
        effects: {
          attributeEffects: [{ attribute: 'constitution', change: -3 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'assets', change: -50 }, { resource: 'minerals', change: -5 }],
        },
        preview: '挤在狭窄的掩体里度过最危险的48小时',
      },
      {
        id: 'emergency_shield',
        text: '启动实验性电磁防护罩，赌一把新技术',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'luck', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'spaceEnergy', change: -10 }],
          deathRisk: 0.03,
        },
        preview: '如果防护罩成功运作，将成为太空防御技术的里程碑',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 9. 太空孤独感
  {
    id: 'space_pioneer_009',
    stage: 'space_pioneer',
    type: 'negative',
    title: '深空孤独',
    description: '你从月球基地的穹顶望出去，地球只是天空中一个蓝色的小点。距离上次回地球已经过去三年了。基地心理医生的报告越来越令人忧虑：30%的驻留人员出现了不同程度的抑郁症状，有人开始拒绝与他人交流，有人在私密通讯中表达了想回家的强烈愿望。太空征途的代价，不仅仅是金钱和技术。',
    choices: [
      {
        id: 'vr_earth_program',
        text: '部署高保真VR地球模拟系统，让所有人随时"回家"',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 4 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 5 }, { resource: 'assets', change: -60 }],
        },
        preview: '虚拟的蓝天白云，或许能抚慰真实的乡愁',
      },
      {
        id: 'family_migration',
        text: '开放家属随迁计划，让家庭在太空团聚',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'population', change: 3 }, { resource: 'assets', change: -120 }],
        },
        preview: '有家人的地方就是家，哪怕在月球上',
      },
      {
        id: 'mandatory_rotation',
        text: '强制实施半年轮换，每人必须回地球休整',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 6 }],
          resourceEffects: [{ resource: 'assets', change: -100 }, { resource: 'minerals', change: -3 }],
        },
        preview: '效率降低了，但没有人崩溃，这才是可持续的太空事业',
      },
    ],
    autoResolve: false,
    probability: 0.65,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 10. 反太空运动（地球上）
  {
    id: 'space_pioneer_010',
    stage: 'space_pioneer',
    type: 'negative',
    title: '地球上的反太空浪潮',
    description: '"把钱花在地球上！"——这条标语出现在全球数百个城市的街头。一场声势浩大的反太空运动席卷地球：民众质疑为什么要把数万亿投入遥不可及的太空，而地球上仍有数亿人生活在贫困线以下。几个主要国家的议会开始讨论削减太空预算，你的地球供应链面临中断风险。',
    choices: [
      {
        id: 'public_campaign',
        text: '发起大规模公关行动，展示太空技术对地球生活的贡献',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 8 }, { resource: 'assets', change: -80 }],
        },
        preview: '让人们看到太空技术如何改善了他们的日常生活',
      },
      {
        id: 'earth_aid_program',
        text: '用太空矿产收益设立地球扶贫基金',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 7 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 15 }, { resource: 'assets', change: -150 }, { resource: 'minerals', change: -8 }],
        },
        preview: '用实际行动证明太空事业不是富人的玩具',
      },
      {
        id: 'ignore_protests',
        text: '无视抗议，太空事业不能因短视而停滞',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'charisma', change: -8 }],
          resourceEffects: [{ resource: 'influence', change: -10 }],
        },
        preview: '历史会证明你是对的——或者不会',
      },
    ],
    autoResolve: false,
    probability: 0.55,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 11. 国际太空合作
  {
    id: 'space_pioneer_011',
    stage: 'space_pioneer',
    type: 'positive',
    title: '国际太空合作峰会',
    description: '各主要航天国家的代表齐聚你的轨道空间站，这是人类历史上第一次在太空中举行国际峰会。议题是建立"太空联合开发框架"，将各国分散的太空资源整合起来。你作为目前最大的太空资产持有者，拥有最大的话语权。但合作意味着分享——你的技术优势和先发地位将被稀释。',
    choices: [
      {
        id: 'lead_cooperation',
        text: '主导合作框架，以领袖身份整合各方力量',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 15 }, { resource: 'techPoints', change: 8 }, { resource: 'assets', change: -100 }],
        },
        preview: '你将成为太空联盟的缔造者',
      },
      {
        id: 'selective_cooperation',
        text: '选择性合作，核心技术不分享',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'ambition', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'techPoints', change: 3 }],
        },
        preview: '既保住了底牌，又维持了表面上的合作关系',
      },
      {
        id: 'reject_cooperation',
        text: '拒绝合作框架，太空是自由竞争的疆域',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 6 }, { attribute: 'charisma', change: -5 }],
          resourceEffects: [{ resource: 'influence', change: -8 }, { resource: 'militaryPower', change: 5 }],
        },
        preview: '独狼之路，强者不需要盟友',
      },
    ],
    autoResolve: false,
    probability: 0.6,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 12. 太空竞争——对手崛起
  {
    id: 'space_pioneer_012',
    stage: 'space_pioneer',
    type: 'negative',
    title: '太空竞争者的挑战',
    description: '一个新兴航天势力以惊人的速度崛起，他们的可重复使用火箭技术甚至在某些指标上超越了你。更令人不安的是，他们在火星着陆点附近建立了自己的前哨站，距离你的基地只有200公里。太空不再是你一个人的游乐场了。',
    choices: [
      {
        id: 'tech_race',
        text: '加大研发投入，用技术碾压对手',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 15 }, { resource: 'assets', change: -200 }],
        },
        preview: '技术是最好的护城河',
      },
      {
        id: 'merge_proposal',
        text: '提出合并方案，化敌为友',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'assets', change: -100 }],
        },
        preview: '如果不能打败他们，就加入他们——反过来也行',
      },
    ],
    autoResolve: false,
    probability: 0.55,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 13. 太空中的意外发现
  {
    id: 'space_pioneer_013',
    stage: 'space_pioneer',
    type: 'positive',
    title: '月球地下洞穴发现',
    description: '月球基地的地质探测雷达发现了一个巨大的地下熔岩管洞穴，空间足够容纳一座小城市。洞穴天然屏蔽了宇宙辐射和微陨石，温度也比月表稳定得多。这是建设大规模月球城市的理想场所。',
    choices: [
      {
        id: 'underground_city',
        text: '立刻启动"月下城"计划，在洞穴中建设永久定居点',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 4 }, { attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'population', change: 5 }, { resource: 'colonies', change: 1 }, { resource: 'assets', change: -200 }],
        },
        preview: '月球城市不再是科幻，而是你亲手打造的现实',
      },
      {
        id: 'research_cave',
        text: '先进行详细地质勘察，确保洞穴结构稳定',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 4 }],
          resourceEffects: [{ resource: 'techPoints', change: 10 }, { resource: 'assets', change: -50 }],
        },
        preview: '小心驶得万年船，月球地质学还有太多未知',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 14. 太空军事化争议
  {
    id: 'space_pioneer_014',
    stage: 'space_pioneer',
    type: 'neutral',
    title: '太空军事化抉择',
    description: '地球上的地缘政治紧张局势延伸到了太空。几个国家开始在近地轨道部署武器平台，你的太空资产面临前所未有的安全威胁。军事顾问建议你也建立自己的太空防御系统，但太空武器化将打破你一直倡导的和平开发原则。',
    choices: [
      {
        id: 'build_defense',
        text: '建立防御性太空军事力量',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'militaryPower', change: 10 }, { resource: 'assets', change: -150 }, { resource: 'influence', change: -5 }],
        },
        preview: '和平需要实力保障，但军备竞赛的阴影笼罩太空',
      },
      {
        id: 'diplomatic_solution',
        text: '推动签署《太空非武器化条约》',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 12 }, { resource: 'assets', change: -50 }],
        },
        preview: '用外交手段维护太空和平——如果各方都能遵守的话',
      },
    ],
    autoResolve: false,
    probability: 0.55,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 15. 太空婚礼
  {
    id: 'space_pioneer_015',
    stage: 'space_pioneer',
    type: 'positive',
    title: '第一场太空婚礼',
    description: '你的月球基地迎来了一个特殊时刻：两位驻站工程师决定在月球上举办人类历史上第一场太空婚礼。整个基地都在为这件事兴奋不已。这不仅是一个浪漫的故事，更是一个象征——人类不再只是太空的过客，而是开始在这里建立真正的生活。',
    choices: [
      {
        id: 'grand_ceremony',
        text: '举办盛大的太空婚礼，向全地球直播',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 10 }, { resource: 'assets', change: -30 }],
        },
        preview: '数十亿人观看了这场在群星之间举行的婚礼',
      },
      {
        id: 'simple_ceremony',
        text: '简单而温馨的私人仪式',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 6 }, { attribute: 'charisma', change: 3 }],
        },
        preview: '在月球穹顶下的安静承诺，比任何直播都真实',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 16. 太空出生
  {
    id: 'space_pioneer_016',
    stage: 'space_pioneer',
    type: 'positive',
    title: '太空中诞生的第一个孩子',
    description: '一声啼哭划破了月球基地医疗舱的寂静——人类历史上第一个在地球之外出生的孩子来到了这个世界。整个基地沸腾了，地球上的媒体疯狂报道。但医学团队也提出了严肃的问题：在低重力环境中出生的孩子，骨骼和器官发育是否会受到影响？这个孩子的国籍应该是什么？',
    choices: [
      {
        id: 'celebrate_space_born',
        text: '庆祝这个历史性时刻，给孩子起名"星辰"',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 6 }, { attribute: 'mentality', change: 4 }],
          resourceEffects: [{ resource: 'influence', change: 12 }, { resource: 'population', change: 1 }],
        },
        preview: '这个孩子是太空时代的象征，也是你事业最好的证明',
      },
      {
        id: 'medical_priority',
        text: '立即将母子送回地球，确保孩子健康发育',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'assets', change: -30 }, { resource: 'techPoints', change: 5 }],
        },
        preview: '生命安全高于一切象征意义',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 17. 太空法律体系
  {
    id: 'space_pioneer_017',
    stage: 'space_pioneer',
    type: 'neutral',
    title: '太空法律的奠基',
    description: '随着太空人口突破一千人，一个棘手的问题浮出水面：太空中的纠纷该由谁来裁决？月球基地上发生了第一起财产纠纷和一起人身伤害案件，地球上的法律体系对38万公里外的事务鞭长莫及。你需要为太空社会制定第一部法典。',
    choices: [
      {
        id: 'space_constitution',
        text: '起草《太空公民宪章》，建立独立的太空法律体系',
        effects: {
          specialFlag: 'space_law',
          attributeEffects: [{ attribute: 'intelligence', change: 4 }, { attribute: 'charisma', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 10 }],
        },
        preview: '你正在为一个新文明奠定法律基石',
      },
      {
        id: 'extend_earth_law',
        text: '沿用地球法律框架，增加太空适用条款',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 5 }],
        },
        preview: '保守但稳妥，地球的法律智慧仍然适用',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // === 以下为可重复事件 (8个) ===

  // 18. 太空补给链危机（可重复）
  {
    id: 'space_pioneer_r01',
    stage: 'space_pioneer',
    type: 'negative',
    title: '太空补给链中断',
    description: '地球发射场因极端天气关闭，原定的补给船延误了三周。月球基地的淡水储备只够维持12天，食物储备略多一些但也很紧张。基地里弥漫着一种压抑的不安。',
    descriptionVariants: [
      '运载火箭在大气层内发生引擎故障，补给舱坠入太平洋。基地的关键设备零件告急，3D打印机的原料也所剩无几。你盯着库存清单，每一个数字都让你皱眉。',
      '地球端的供应商因为政治原因被制裁，你的补给合同一夜之间成了废纸。替代供应商最快也需要两个月才能投入生产。基地里已经开始配给食物了。',
    ],
    choices: [
      {
        id: 'ration_supplies',
        text: '实施严格配给制，同时紧急联系备用发射供应商',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'assets', change: -60 }, { resource: 'minerals', change: -3 }],
        },
        preview: '紧巴巴地撑过去了，但所有人都瘦了一圈',
      },
      {
        id: 'local_production',
        text: '加速基地自给自足系统建设',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'techPoints', change: 8 }, { resource: 'assets', change: -100 }],
        },
        preview: '危机倒逼了太空农业和循环系统的突破',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    repeatable: true,
    cooldown: 5,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 19. 太空基地事故（可重复）
  {
    id: 'space_pioneer_r02',
    stage: 'space_pioneer',
    type: 'negative',
    title: '基地突发事故',
    description: '月球基地3号气密舱发生微陨石撞击，气压警报响彻整个基地。紧急密封程序自动启动，但舱内的三名工程师被困在了快速减压的空间里。你的应急团队正在以最快速度赶往现场。',
    descriptionVariants: [
      '采矿钻头在月球表面作业时引发了一次意外的月壤塌陷。两台重型设备被掩埋，一名操作员受了重伤。月尘在真空中缓慢飘散，救援工作异常困难。',
      '基地实验室中一台高压反应炉突然超温，冷却系统失灵。自动灭火装置启动后，大量灭火气体扩散到了相邻的居住区，引发了恐慌和呼吸道不适。',
    ],
    choices: [
      {
        id: 'immediate_rescue',
        text: '全力救援，不惜一切代价',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: -5 }],
          resourceEffects: [{ resource: 'assets', change: -80 }, { resource: 'spaceEnergy', change: -5 }],
          deathRisk: 0.02,
        },
        preview: '生死时速，但你们不会放弃任何一个人',
      },
      {
        id: 'protocol_response',
        text: '按标准应急预案执行，确保不扩大损失',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'assets', change: -50 }],
          deathRisk: 0.04,
        },
        preview: '冷静的决策或许更能保全大局',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 5,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 20. 太空资源发现（可重复）
  {
    id: 'space_pioneer_r03',
    stage: 'space_pioneer',
    type: 'positive',
    title: '新矿脉发现',
    description: '地质探测团队传来振奋人心的消息：在月球基地附近发现了一处品位极高的钛铁矿矿脉。初步估算储量足以供应基地运转十年以上，而且开采难度远低于预期。',
    descriptionVariants: [
      '近地小行星探测器在一颗编号为2031-KT4的小行星上发现了罕见的铱元素富集区，含量是地球矿藏的数百倍。这种材料在航天器防热层制造中至关重要。',
      '月球南极的一次深层钻探意外钻穿了一个冰层，地下水冰的储量远超此前所有估计。足够的水意味着氧气、饮用水和火箭燃料——月球基地的自给能力将大幅提升。',
    ],
    choices: [
      {
        id: 'immediate_mining',
        text: '立即投入开采，抢占资源先机',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }],
          resourceEffects: [{ resource: 'minerals', change: 15 }, { resource: 'assets', change: 80 }],
        },
        preview: '太空矿产源源不断地充实你的太空帝国',
      },
      {
        id: 'survey_first',
        text: '先完成详细勘察，制定可持续开采计划',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'minerals', change: 8 }, { resource: 'techPoints', change: 5 }, { resource: 'assets', change: 30 }],
        },
        preview: '磨刀不误砍柴工，长远来看收益更高',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 4,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 21. 船员士气事件（可重复）
  {
    id: 'space_pioneer_r04',
    stage: 'space_pioneer',
    type: 'neutral',
    title: '基地士气波动',
    description: '月球基地的季度心理评估结果出炉：整体士气偏低。长期与地球隔绝、高强度工作、狭小的生活空间，这些因素正在消磨团队的热情。几名核心技术人员私下表示合同到期后不再续签。',
    descriptionVariants: [
      '一段从基地泄露的视频在地球社交媒体上疯传：画面中，几名宇航员在狭小的宿舍里闷闷不乐，有人对着镜头说"我后悔来了"。舆论哗然，新一批志愿者的报名人数骤降60%。',
      '基地食堂的菜单已经三个月没有更新，每天重复的脱水食品让所有人都提不起精神。一位厨师用有限的材料做出了一道创意料理，结果整个基地排起了长队——人们渴望的不仅是味觉，更是一点生活的变化。',
    ],
    choices: [
      {
        id: 'improve_conditions',
        text: '大幅改善基地生活条件，增加娱乐和休闲设施',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'assets', change: -60 }],
        },
        preview: '快乐的团队才是高效的团队',
      },
      {
        id: 'bonus_incentives',
        text: '提高太空工作津贴和地球假期天数',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 1 }],
          resourceEffects: [{ resource: 'assets', change: -40 }, { resource: 'money', change: -20 }],
        },
        preview: '用真金白银留住人心',
      },
      {
        id: 'motivational_speech',
        text: '亲自前往基地，与团队面对面交流鼓励',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 4 }, { attribute: 'mentality', change: 1 }],
          resourceEffects: [{ resource: 'influence', change: 3 }],
        },
        preview: '你的出现本身就是对团队最好的肯定',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    cooldown: 3,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 22. 设备维护（可重复）
  {
    id: 'space_pioneer_r05',
    stage: 'space_pioneer',
    type: 'negative',
    title: '关键设备老化',
    description: '基地的生命维持系统核心组件——CO2过滤器出现了效率下降的迹象。这批设备已经服役超出了设计寿命，备件库存也不充裕。如果不及时处理，基地内的空气质量将在数周内恶化到危险水平。',
    descriptionVariants: [
      '太阳能电池板阵列中的三分之一出现了微裂纹，发电效率骤降。月球昼夜交替的极端温差加速了材料疲劳。基地的能源供给紧张起来，非必要设备已被下令关闭。',
      '基地的水循环净化系统发出了故障警报。三级过滤膜的降解速度超出预期，净化后的水中检测到了超标的矿物质。所有人都被告知暂时切换到瓶装备用水，但储备有限。',
    ],
    choices: [
      {
        id: 'emergency_repair',
        text: '组织紧急维修，用现有材料改装替代方案',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 3 }],
          resourceEffects: [{ resource: 'assets', change: -40 }, { resource: 'minerals', change: -5 }],
        },
        preview: '太空中的工程师都是天才——他们必须是',
      },
      {
        id: 'order_replacement',
        text: '紧急向地球订购替换部件，优先发射',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'assets', change: -80 }],
        },
        preview: '等待从地球运来的零件，漫长而焦虑',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    repeatable: true,
    cooldown: 4,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 23. 发射窗口事件（可重复）
  {
    id: 'space_pioneer_r06',
    stage: 'space_pioneer',
    type: 'neutral',
    title: '发射窗口决策',
    description: '火星转移轨道的最佳发射窗口即将开启，持续时间仅有17天。你的新一批殖民物资已经准备就绪，但运载火箭的第三级引擎在测试中出现了微小的振动异常。工程师说"大概率没问题"，但没人能给出100%的保证。下一个窗口要等26个月。',
    descriptionVariants: [
      '月球-地球最优返回窗口还有48小时就要关闭。一批轮换期满的工程师正在等待返回地球，但着陆场突然接到报告：预定着陆区上空有一片太空碎片云正在飘过。延迟发射意味着这批人要在月球多待4个月。',
      '一颗近地小行星即将进入最佳拦截轨道，如果错过这次机会，想要采集它的稀有样本就要等七年。但你的探测飞船刚完成一次远程任务返回，还没来得及全面检修。你是冒险发射，还是等下一次？',
    ],
    choices: [
      {
        id: 'launch_now',
        text: '按时发射，抓住窗口',
        effects: {
          attributeEffects: [{ attribute: 'ambition', change: 3 }, { attribute: 'luck', change: -3 }],
          resourceEffects: [{ resource: 'assets', change: -50 }],
          deathRisk: 0.02,
        },
        preview: '时间不等人，风险在可接受范围内',
      },
      {
        id: 'delay_launch',
        text: '推迟发射，安全第一',
        effects: {
          attributeEffects: [{ attribute: 'intelligence', change: 1 }, { attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'assets', change: -30 }],
        },
        preview: '稳妥但代价是时间——最昂贵的资源',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    repeatable: true,
    cooldown: 3,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 24. 太空中的文化创造（可重复）
  {
    id: 'space_pioneer_r07',
    stage: 'space_pioneer',
    type: 'positive',
    title: '太空文化绽放',
    description: '月球基地的一名工程师在业余时间创作了一首歌曲《月光下的故乡》，用基地通讯频道分享后引起了整个太空社区的共鸣。这首歌被传回地球后迅速走红，人们第一次听到了来自外太空的乡愁。太空文化正在自发地生长。',
    descriptionVariants: [
      '一位驻站科学家用3D打印机和月壤材料创作了一组雕塑——《最初的脚印》，记录了人类在月球上活动的点点滴滴。作品照片传回地球后，多家艺术馆争相邀展。',
      '基地里的年轻人自发组织了第一届"月球电影节"，用手机和简陋设备拍摄了十几部短片，题材从太空生活的酸甜苦辣到对地球的思念。有一部片子让整个基地的人都流了泪。',
    ],
    choices: [
      {
        id: 'support_culture',
        text: '设立太空文化基金，鼓励创作',
        effects: {
          attributeEffects: [{ attribute: 'charisma', change: 3 }, { attribute: 'mentality', change: 3 }],
          resourceEffects: [{ resource: 'influence', change: 5 }, { resource: 'assets', change: -20 }],
        },
        preview: '文明不仅需要技术，更需要灵魂',
      },
      {
        id: 'practical_focus',
        text: '欣赏但不投入资源，工作仍是第一位',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: 1 }],
        },
        preview: '文化会自己生长，不需要刻意浇灌',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    repeatable: true,
    cooldown: 4,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },

  // 25. 太空医疗紧急事件（可重复）
  {
    id: 'space_pioneer_r08',
    stage: 'space_pioneer',
    type: 'negative',
    title: '太空医疗危机',
    description: '一名基地核心工程师突发急性阑尾炎，剧烈腹痛让他几乎无法站立。基地只有一名有外科经验的医生，设备也远不如地球医院完善。最近的地球医院在38万公里之外。医生说："我可以做手术，但风险比地球上大得多。"',
    descriptionVariants: [
      '太空辐射的长期影响开始显现：几名早期驻站人员的血检报告显示白细胞异常。医疗团队无法确定这是辐射导致的前驱症状还是太空环境下的正常波动，但谨慎起见，他们建议这些人立即返回地球。',
      '一场罕见的太空适应综合症侵袭了月球基地，多名人员出现严重的眩晕、恶心和视觉障碍。地球的航天医学专家通过远程会诊后表示，他们也是第一次见到这种症状组合。',
    ],
    choices: [
      {
        id: 'space_surgery',
        text: '在基地进行手术/治疗，信任你的太空医疗团队',
        effects: {
          attributeEffects: [{ attribute: 'constitution', change: -3 }, { attribute: 'intelligence', change: 1 }],
          resourceEffects: [{ resource: 'techPoints', change: 3 }, { resource: 'assets', change: -20 }],
          deathRisk: 0.03,
        },
        preview: '太空医学在实践中艰难成长',
      },
      {
        id: 'evacuate_to_earth',
        text: '紧急后送地球，不冒不必要的风险',
        effects: {
          attributeEffects: [{ attribute: 'mentality', change: -3 }],
          resourceEffects: [{ resource: 'assets', change: -60 }, { resource: 'population', change: -1 }],
        },
        preview: '安全第一，但每次后送都在提醒所有人：太空仍然是危险的',
      },
    ],
    autoResolve: false,
    probability: 0.35,
    repeatable: true,
    cooldown: 5,
    conditions: [
      { type: 'flag', target: 'space_base', operator: '==', value: 'true' },
    ],
  },
]
