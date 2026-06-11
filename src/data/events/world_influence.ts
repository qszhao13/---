import type { GameEvent } from '../../types/game'

export const worldInfluenceEvents: GameEvent[] = [
  {
    id: 'world_influence_media_empire',
    stage: 'world_influence',
    type: 'critical',
    title: '叙事王座',
    description: '深夜的跨洋并购协议在加密频道中完成。新闻台、流媒体、搜索入口与社交舆论场正在你看不见的指尖下重新编排。总统的演讲、资本的恐慌、街头的愤怒，都只是等待被剪辑的素材。你终于有机会把世界的真相，改写成你愿意出售的版本。',
    choices: [
      {
        id: 'build_total_media_machine',
        text: '一口气吞下全球媒体矩阵，统一口径',
        effects: {
          specialFlag: 'media_empire',
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -160 },
            { resource: 'influence', change: 25 },
          ],
        },
        preview: '你将定义世界看到什么、相信什么。',
      },
      {
        id: 'buy_key_outlets_only',
        text: '只控制关键节点，保留表面自由',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -90 },
            { resource: 'influence', change: 15 },
          ],
        },
        preview: '看似多元，实则每条路都通向你。',
      },
      {
        id: 'stay_behind_the_screen',
        text: '放弃直接并购，改为扶植代理人操盘',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -50 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '更隐蔽，更安全，但掌控力有限。',
      },
      {
        id: 'weaponize_disinformation',
        text: '打造情绪工厂，让谣言先于事实抵达',
        effects: {
          specialFlag: 'media_empire',
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'mentality', change: -6 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -120 },
            { resource: 'influence', change: 20 },
          ],
        },
        preview: '恐惧与愤怒比真相传播得更快。',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    minAge: 45,
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 80 },
      { type: 'resource', target: 'assets', operator: '>=', value: 500 },
    ],
  },
  {
    id: 'world_influence_military_industry',
    stage: 'world_influence',
    type: 'critical',
    title: '钢铁承包人',
    description: '几家濒临破产的军工企业正在等待新主人。导弹制导芯片、无人机总装线、外包战争合同与灰色佣兵物流都摆在你的案头。国家会谴责暴利，但战争从来不缺买单者。你只要决定，是做兵工厂的主人，还是战场的会计师。',
    choices: [
      {
        id: 'buy_entire_contractor_chain',
        text: '收购全链条军工集团，垄断战争供应',
        effects: {
          specialFlag: 'military_contractor',
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'intelligence', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -180 },
            { resource: 'militaryPower', change: 25 },
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '炮火越密，你的权杖越稳。',
      },
      {
        id: 'take_defense_ai_niche',
        text: '只拿高技术军用AI与无人系统业务',
        effects: {
          specialFlag: 'military_contractor',
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -110 },
            { resource: 'militaryPower', change: 15 },
            { resource: 'techPoints', change: 8 },
          ],
        },
        preview: '你不卖子弹，你出售未来战场。',
      },
      {
        id: 'fund_both_sides_secretly',
        text: '暗中投资交战双方的供应网络',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'mentality', change: -5 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -90 },
            { resource: 'militaryPower', change: 12 },
            { resource: 'influence', change: 12 },
          ],
        },
        preview: '输赢不重要，重要的是你永远赚钱。',
      },
    ],
    autoResolve: false,
    probability: 0.18,
    unique: true,
    minAge: 46,
    conditions: [
      { type: 'resource', target: 'assets', operator: '>=', value: 550 },
      { type: 'resource', target: 'influence', operator: '>=', value: 70 },
    ],
  },
  {
    id: 'world_influence_private_army',
    stage: 'world_influence',
    type: 'critical',
    title: '私军黑旗',
    description: '你的顾问递来一份名单：退役特种兵、失业军火商、无人机教官、海外安全顾问。他们都在等待一个足够慷慨、又足够冷酷的雇主。各国边境之外，总有法律触及不到的真空地带，而你正打算在那里豢养自己的秩序。',
    choices: [
      {
        id: 'form_elite_private_army',
        text: '组建精锐私军，直接听命于你',
        effects: {
          specialFlag: 'private_army',
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -150 },
            { resource: 'militaryPower', change: 22 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '从此你不只发布命令，你还能执行命令。',
      },
      {
        id: 'build_security_front_company',
        text: '先成立国际安保公司，慢慢军事化',
        effects: {
          specialFlag: 'private_army',
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -90 },
            { resource: 'militaryPower', change: 14 },
            { resource: 'influence', change: 6 },
          ],
        },
        preview: '以合法名义豢养武装，是更现代的办法。',
      },
      {
        id: 'rent_existing_mercenaries',
        text: '不自建，只租用现成佣兵组织',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -60 },
            { resource: 'militaryPower', change: 8 },
          ],
        },
        preview: '便宜灵活，但忠诚从来只属于更高报价。',
      },
    ],
    autoResolve: false,
    probability: 0.16,
    unique: true,
    minAge: 47,
    conditions: [
      { type: 'resource', target: 'assets', operator: '>=', value: 600 },
      { type: 'resource', target: 'influence', operator: '>=', value: 85 },
    ],
  },
  {
    id: 'world_influence_election_probe',
    stage: 'world_influence',
    type: 'neutral',
    title: '选票背面的算法',
    description: '一个中等国家即将举行大选，你的分析团队已经拿到了数百万选民画像。宗教、物价、治安、失业，每一种焦虑都可以被定向放大。候选人们还在台上争辩理想，而你已经在屏幕背后挑选未来的国家方向。',
    choices: [
      {
        id: 'microtarget_voters',
        text: '发动数据操盘，精准投喂每一种情绪',
        effects: {
          specialFlag: 'election_manipulator',
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -45 },
            { resource: 'influence', change: 12 },
          ],
        },
        preview: '人们以为自己在选择，其实只是被引导。',
      },
      {
        id: 'fund_all_campaigns',
        text: '同时资助主要阵营，确保谁赢都欠你人情',
        effects: {
          specialFlag: 'election_manipulator',
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'intelligence', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -70 },
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '这不是押注胜者，这是购买整个赛局。',
      },
      {
        id: 'watch_without_touching',
        text: '先观望，不在第一轮暴露自己的手',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'intelligence', change: 1 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 5 },
          ],
        },
        preview: '谨慎并非软弱，而是更长远的算计。',
      },
    ],
    autoResolve: false,
    probability: 0.36,
    minAge: 45,
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 60 },
    ],
  },
  {
    id: 'world_influence_election_blowback',
    stage: 'world_influence',
    type: 'negative',
    title: '泄露的竞选黑金',
    description: '匿名档案被扔上了国际论坛，几笔原本隐藏在离岸基金和咨询合同背后的资金流，突然连成了一张清晰得可怕的网。记者、反对派与情报机构像嗅到血腥味的鲨鱼一样聚拢而来。你的手还藏在黑暗里，但黑暗已经开始发光。',
    choices: [
      {
        id: 'erase_the_trail',
        text: '动用媒体与律师团迅速灭火',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'mentality', change: -4 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -55 },
            { resource: 'influence', change: -8 },
          ],
        },
        preview: '火能压住，但焦味会留很久。',
      },
      {
        id: 'sacrifice_middlemen',
        text: '切断中间人，把责任全部推给代理团队',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'charisma', change: -4 },
          ],
          resourceEffects: [
            { resource: 'influence', change: -5 },
            { resource: 'assets', change: -20 },
          ],
        },
        preview: '你保住了自己，但忠诚会变得更昂贵。',
      },
      {
        id: 'double_down_on_chaos',
        text: '反向放料，引爆更大的丑闻转移视线',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 2 },
            { attribute: 'mentality', change: -6 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -35 },
            { resource: 'influence', change: -3 },
          ],
        },
        preview: '当所有人都肮脏时，你就显得没那么脏。',
      },
    ],
    autoResolve: false,
    probability: 0.22,
    minAge: 46,
    conditions: [
      { type: 'flag', target: 'election_manipulator', operator: '==', value: 'true' },
    ],
  },
  {
    id: 'world_influence_government_balancing',
    stage: 'world_influence',
    type: 'neutral',
    title: '王座之间的平衡术',
    description: '两个互相猜忌的大国同时向你递出橄榄枝。一个要你的资本与技术，一个要你的渠道与舆论。任何一边都以为你会成为盟友，但你真正想做的，是让他们都离不开你，同时都不敢完全信任你。',
    choices: [
      {
        id: 'play_both_governments',
        text: '同时向双方输送筹码，维持危险平衡',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 15 },
            { resource: 'assets', change: 30 },
          ],
        },
        preview: '你不站队，你让队伍围着你站。',
      },
      {
        id: 'back_one_hegemon',
        text: '押注更强一方，换取明确特权',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 2 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 10 },
            { resource: 'assets', change: 45 },
          ],
        },
        preview: '回报更快，但你也会被写进对方的名册。',
      },
      {
        id: 'sell_access_only',
        text: '只卖情报与通道，不卷入结盟',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'intelligence', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: 20 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '浅尝辄止，稳健积累你的谈判资本。',
      },
    ],
    autoResolve: false,
    probability: 0.34,
    minAge: 45,
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 70 },
    ],
  },
  {
    id: 'world_influence_sanction_maze',
    stage: 'world_influence',
    type: 'negative',
    title: '制裁迷宫',
    description: '你支持的一系列跨境交易开始引起注意，几家政府部门正在讨论把你的离岸实体列入限制名单。银行开始变得迟疑，旧盟友在电话里说话也比从前慢了半拍。世界政治不是棋盘，它是一张看不见的绞索网，而你刚刚碰到其中一根线。',
    choices: [
      {
        id: 'reroute_through_shells',
        text: '迅速换壳换线，重建离岸通道',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 1 },
            { attribute: 'ambition', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -40 },
            { resource: 'influence', change: -5 },
          ],
        },
        preview: '代价不小，但你的网络还能继续呼吸。',
      },
      {
        id: 'buy_political_cover',
        text: '砸钱游说，争取特例豁免',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 1 },
            { attribute: 'mentality', change: -3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -75 },
            { resource: 'influence', change: 5 },
          ],
        },
        preview: '特权总能开路，只是价格越来越高。',
      },
      {
        id: 'retreat_from_region',
        text: '主动撤离热点区域，保全大局',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'ambition', change: -5 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -25 },
            { resource: 'influence', change: -6 },
          ],
        },
        preview: '你躲过一轮清算，但也失去了一部分锋芒。',
      },
    ],
    autoResolve: false,
    probability: 0.24,
    minAge: 46,
    conditions: [
      { type: 'resource', target: 'assets', operator: '>=', value: 450 },
    ],
  },
  {
    id: 'world_influence_conflict_mediation',
    stage: 'world_influence',
    type: 'positive',
    title: '停火桌上的影子',
    description: '边境炮火已响了四个月，难民潮冲垮了邻国港口。官方使节一个个失败而归后，终于有人低声提起你的名字。你没有国旗，也没有宪章，但你有钱、有渠道、有让交战双方都害怕失去的资源。也许这一次，战争会因为你而暂停。',
    choices: [
      {
        id: 'broker_fragile_truce',
        text: '促成脆弱停火，换取地区仲裁地位',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 18 },
            { resource: 'assets', change: 25 },
          ],
        },
        preview: '世界会记住你平息战火的名字。',
      },
      {
        id: 'sell_peace_as_service',
        text: '收取巨额调停费，把和平变成产品',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 1 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: 50 },
            { resource: 'influence', change: 12 },
          ],
        },
        preview: '和平也可以有账单，而账单由你开。',
      },
      {
        id: 'stay_unofficial',
        text: '只做幕后撮合，不接受公开致谢',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '你的力量不必被看见，也会被敬畏。',
      },
    ],
    autoResolve: false,
    probability: 0.28,
    minAge: 45,
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 75 },
    ],
  },
  {
    id: 'world_influence_conflict_instigation',
    stage: 'world_influence',
    type: 'negative',
    title: '边境点火人',
    description: '你的战争分析师给出一份冷静得近乎残忍的报告：只要一场有限冲突爆发，航运价格、能源合约、军工订单和政局重组都将为你带来惊人的收益。战争不是失控，而是一种可预测的市场波动。你要做的，只是把第一根火柴丢进风里。',
    choices: [
      {
        id: 'ignite_proxy_tension',
        text: '扶植代理人，制造可控升级',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 6 },
            { attribute: 'mentality', change: -8 },
          ],
          resourceEffects: [
            { resource: 'assets', change: 70 },
            { resource: 'militaryPower', change: 10 },
            { resource: 'influence', change: -6 },
          ],
        },
        preview: '你的利润表会发亮，但尸体不会说话。',
      },
      {
        id: 'arm_one_side_quietly',
        text: '暗中武装一方，换取未来控制权',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 4 },
          ],
          resourceEffects: [
            { resource: 'assets', change: 40 },
            { resource: 'militaryPower', change: 8 },
            { resource: 'influence', change: -4 },
          ],
        },
        preview: '你投资的不只是军火，也是战后秩序。',
      },
      {
        id: 'reject_the_escalation',
        text: '压下报告，拒绝让世界为你流血',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 4 },
            { attribute: 'ambition', change: -4 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 6 },
          ],
        },
        preview: '你暂时放过了世界，也放过了自己。',
      },
    ],
    autoResolve: false,
    probability: 0.23,
    minAge: 46,
  },
  {
    id: 'world_influence_tech_monopoly',
    stage: 'world_influence',
    type: 'neutral',
    title: '垄断者与法槌',
    description: '你的平台已经吞下支付、身份、云算力与公共信息分发。越来越多的国家开始说同一句话：你不是公司，你是未受约束的基础设施。反垄断调查、拆分威胁和巨额罚单接踵而至，但你也知道，世界早已戒不掉你提供的便利。',
    choices: [
      {
        id: 'fight_antitrust_head_on',
        text: '正面迎战监管，捍卫技术帝国完整',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -80 },
            { resource: 'influence', change: 12 },
          ],
        },
        preview: '你要让政府明白，拆你就是拆世界运转。',
      },
      {
        id: 'spin_off_sacrificial_unit',
        text: '主动拆出一部分业务，保住核心控制权',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -35 },
            { resource: 'influence', change: 8 },
            { resource: 'techPoints', change: 6 },
          ],
        },
        preview: '你切掉一根手指，换整只手继续握拳。',
      },
      {
        id: 'open_the_ecosystem',
        text: '表面开放接口，实则保持底层锁定',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 10 },
            { resource: 'assets', change: -20 },
          ],
        },
        preview: '你给他们自由的幻觉，保留真正的钥匙。',
      },
    ],
    autoResolve: false,
    probability: 0.27,
    minAge: 45,
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 70 },
      { type: 'resource', target: 'assets', operator: '>=', value: 500 },
    ],
  },
  {
    id: 'world_influence_global_network',
    stage: 'world_influence',
    type: 'positive',
    title: '寰球回声网',
    description: '海底光缆、低轨卫星、中立数据港与加密终端正在被一张新网络悄悄串联。它不悬挂任何国家标志，却能穿透审查、战争与断电。你不再只是影响信息流向，你开始重新定义谁可以发声、谁会被听见，以及谁会永远沉默。',
    choices: [
      {
        id: 'build_open_global_network',
        text: '建立覆盖全球的通信网络，树立新秩序',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -140 },
            { resource: 'influence', change: 22 },
          ],
        },
        preview: '每一次连接都让世界更靠近你的中心。',
      },
      {
        id: 'build_elite_secure_backbone',
        text: '只服务权贵与政府，打造隐秘骨干网络',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -100 },
            { resource: 'influence', change: 15 },
          ],
        },
        preview: '不必让所有人接入，只要让关键人物离不开。',
      },
      {
        id: 'license_existing_infrastructure',
        text: '收购与授权并行，低调扩张通信版图',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'intelligence', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -70 },
            { resource: 'influence', change: 12 },
          ],
        },
        preview: '速度慢一些，但不容易被群起围攻。',
      },
    ],
    autoResolve: false,
    probability: 0.22,
    unique: true,
    minAge: 46,
    conditions: [
      { type: 'resource', target: 'assets', operator: '>=', value: 600 },
    ],
  },
  {
    id: 'world_influence_space_program',
    stage: 'world_influence',
    type: 'positive',
    title: '轨道上的前哨',
    description: '你的科学委员会提交了一份几乎疯狂的计划：私人轨道发射、近地工业平台、资源勘探先导站。大多数人还把天空当作风景，而你已经把它视为下一层权力空间。谁先把旗帜插上真空，谁就能提前书写未来世纪的产权法。',
    choices: [
      {
        id: 'launch_private_space_program',
        text: '启动私人太空计划，为下个时代落子',
        effects: {
          specialFlag: 'space_program',
          attributeEffects: [
            { attribute: 'ambition', change: 6 },
            { attribute: 'intelligence', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -170 },
            { resource: 'techPoints', change: 15 },
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '你把目光从世界抬向宇宙，野心也随之失重。',
      },
      {
        id: 'fund_launch_partnerships',
        text: '投资多国航天合作，借壳切入轨道',
        effects: {
          specialFlag: 'space_program',
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -100 },
            { resource: 'techPoints', change: 10 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '你先借别人的火箭，把自己的名字送上去。',
      },
      {
        id: 'delay_until_ground_stable',
        text: '暂缓计划，先把地球上的棋局下完',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'ambition', change: -3 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: 5 },
          ],
        },
        preview: '你没有停步，只是把发射窗口推迟。',
      },
    ],
    autoResolve: false,
    probability: 0.18,
    unique: true,
    minAge: 48,
    conditions: [
      { type: 'resource', target: 'assets', operator: '>=', value: 650 },
      { type: 'resource', target: 'influence', operator: '>=', value: 80 },
    ],
  },
  {
    id: 'world_influence_intelligence_network',
    stage: 'world_influence',
    type: 'neutral',
    title: '没有名字的耳目',
    description: '商人、外交官、黑客、学者、港口经理、酒店主管与失意官员，被同一套加密账本悄悄串联。你不需要他们忠于理想，你只需要他们在关键时刻多说一句、少删一封邮件、晚关一扇门。情报从来不是秘密本身，而是谁比谁更早知道秘密。',
    choices: [
      {
        id: 'build_global_spy_ring',
        text: '建立全球情报网，让每座城市都替你说话',
        effects: {
          specialFlag: 'intelligence_network',
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -95 },
            { resource: 'influence', change: 15 },
          ],
        },
        preview: '从此你不再等待消息，消息会主动爬到你桌上。',
      },
      {
        id: 'buy_existing_services',
        text: '收买现成情报人员，快速拼接网络',
        effects: {
          specialFlag: 'intelligence_network',
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'intelligence', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -70 },
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '速度更快，但旧主人的影子不会立刻消失。',
      },
      {
        id: 'keep_intelligence_domestic',
        text: '只布置重点国家，不追求全球覆盖',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'intelligence', change: 2 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -35 },
            { resource: 'influence', change: 6 },
          ],
        },
        preview: '局部有效，但距离全知还差得很远。',
      },
    ],
    autoResolve: false,
    probability: 0.25,
    unique: true,
    minAge: 45,
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 70 },
    ],
  },
  {
    id: 'world_influence_rival_oligarch',
    stage: 'world_influence',
    type: 'neutral',
    title: '另一个幕后之手',
    description: '在一场闭门峰会的安静角落，你第一次见到了那个和你一样不靠头衔统治世界的人。他掌控能源港口、家族银行与一支幽灵般的游说团队。你们谁都没有亮出底牌，但都在对方眼里看见了同一种东西：不愿分享世界的饥饿。',
    choices: [
      {
        id: 'seek_temporary_pact',
        text: '暂时结盟，共同瓜分势力范围',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'intelligence', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 12 },
            { resource: 'assets', change: 20 },
          ],
        },
        preview: '两个怪物短暂握手，世界会更安静也更危险。',
      },
      {
        id: 'probe_for_weakness',
        text: '暗查他的弱点，准备未来清算',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'intelligence', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -30 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '你们现在寒暄，日后很可能只剩一人。',
      },
      {
        id: 'walk_away_coldly',
        text: '不合作也不试探，保持战略距离',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 5 },
          ],
        },
        preview: '克制是一种力量，但也可能错失先机。',
      },
    ],
    autoResolve: false,
    probability: 0.29,
    minAge: 46,
  },
  {
    id: 'world_influence_rival_counterstrike',
    stage: 'world_influence',
    type: 'negative',
    title: '王冠碰撞',
    description: '那位 rival power figure 没有等你先出手。他冻结了一笔关键交易，策反了你在两国之间最重要的联络人，还让几家媒体同时开始追问你的过去。战争并未宣告开始，但所有中立者都已经感到空气中的金属味。',
    choices: [
      {
        id: 'crush_him_financially',
        text: '发动金融围猎，打掉他的现金命脉',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'intelligence', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -85 },
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '不是每场战争都用枪，资本一样能致命。',
      },
      {
        id: 'trade_concessions_for_peace',
        text: '让出部分地盘，换取短暂停战',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'ambition', change: -4 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -30 },
            { resource: 'influence', change: -6 },
          ],
        },
        preview: '你保住了主干，但阴影里的人会闻到退让。',
      },
      {
        id: 'answer_with_blackmail',
        text: '公开他的秘密档案，让他在阳光下腐烂',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: -3 },
            { attribute: 'ambition', change: 4 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 8 },
            { resource: 'assets', change: -25 },
          ],
        },
        preview: '你赢得一轮声势，但也暴露了你的牙齿。',
      },
    ],
    autoResolve: false,
    probability: 0.21,
    minAge: 47,
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 75 },
    ],
  },
  {
    id: 'world_influence_market_shock',
    stage: 'world_influence',
    type: 'positive',
    title: '全球市场的暗门',
    description: '粮食期货、航运指数、稀土出口与主权债券正在同一周出现异常波动。对别人来说这是危机，对你来说却像一扇缓缓打开的暗门。你手里同时掌握供应、舆论和流动性，一次足够精确的推动，便能让整个世界为你的布局重新定价。',
    choices: [
      {
        id: 'engineer_profitable_shock',
        text: '制造有限市场震荡，低吸高抛收割全球',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'ambition', change: 4 },
          ],
          resourceEffects: [
            { resource: 'assets', change: 120 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '世界在恐慌，你在结算。',
      },
      {
        id: 'stabilize_and_profit',
        text: '先救市再收费，让各国主动依赖你',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: 70 },
            { resource: 'influence', change: 15 },
          ],
        },
        preview: '最顶级的收割，是先扮演救世主。',
      },
      {
        id: 'leave_market_alone',
        text: '保持克制，不碰这次系统级机会',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 5 },
          ],
        },
        preview: '你放弃了暴利，但保住了更干净的轮廓。',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    minAge: 46,
    conditions: [
      { type: 'resource', target: 'assets', operator: '>=', value: 500 },
    ],
  },
  {
    id: 'world_influence_un_confrontation',
    stage: 'world_influence',
    type: 'negative',
    title: '联合国大厅的审判日',
    description: '你的名字没有写在任何国旗上，却在联合国非正式会议的议程里被反复提起。有人称你是战争掮客，有人说你是超国家资本的化身。聚光灯打在发言席上，真正被审视的却是你几十年来用金钱和信息缝起来的影子帝国。',
    choices: [
      {
        id: 'defy_the_assembly',
        text: '正面挑衅各国代表，宣称他们离不开你',
        effects: {
          specialFlag: 'un_confrontation',
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'influence', change: -5 },
            { resource: 'assets', change: -20 },
          ],
        },
        preview: '你让他们愤怒，也让他们意识到你的分量。',
      },
      {
        id: 'bribe_and_fragment_vote',
        text: '私下分化阵营，让谴责决议流产',
        effects: {
          specialFlag: 'un_confrontation',
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -60 },
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '大会上说的是原则，走廊里谈的是价格。',
      },
      {
        id: 'offer_humanitarian_concessions',
        text: '拿出援助与让步，软化国际追责',
        effects: {
          specialFlag: 'un_confrontation',
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'charisma', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -50 },
            { resource: 'influence', change: 6 },
          ],
        },
        preview: '你用仁慈包装力量，让敌意少一点刺。',
      },
    ],
    autoResolve: false,
    probability: 0.19,
    unique: true,
    minAge: 47,
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 85 },
    ],
  },
  {
    id: 'world_influence_strategic_weapons',
    stage: 'world_influence',
    type: 'positive',
    title: '最后的威慑',
    description: '一支秘密团队向你展示了新一代高能武器与微型核材料控制方案。地图上那些原本依靠国界维持平衡的红线，在这一刻显得脆弱得像纸。你知道，一旦掌握这种力量，任何谈判桌上都再不会有人敢忽视你的沉默。',
    choices: [
      {
        id: 'fund_deterrence_program',
        text: '秘密推进战略武器计划，建立私人威慑',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 6 },
            { attribute: 'intelligence', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -130 },
            { resource: 'militaryPower', change: 20 },
            { resource: 'techPoints', change: 10 },
          ],
        },
        preview: '拥有终极威慑后，连沉默都会被当作命令。',
      },
      {
        id: 'focus_on_delivery_systems',
        text: '不碰核心材料，只掌控投送与拦截技术',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: -3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -90 },
            { resource: 'militaryPower', change: 14 },
            { resource: 'techPoints', change: 8 },
          ],
        },
        preview: '你避开最危险的那一步，却离它只差半步。',
      },
      {
        id: 'destroy_the_research',
        text: '销毁方案，不让世界再多一颗定时炸弹',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 4 },
            { attribute: 'ambition', change: -5 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 6 },
          ],
        },
        preview: '你亲手掐灭了一个时代最危险的火种。',
      },
    ],
    autoResolve: false,
    probability: 0.17,
    minAge: 48,
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 40 },
    ],
  },
  {
    id: 'world_influence_soft_power_wave',
    stage: 'world_influence',
    type: 'positive',
    title: '文明包装术',
    description: '电影、偶像、教育基金、艺术展、超级赛事与慈善论坛被纳入同一份预算里。枪炮能逼人低头，文化却能让人主动向往。你准备塑造一种全球都愿意模仿的生活方式，再把这种向往悄悄绑定到你的商品、语言与价值叙事上。',
    choices: [
      {
        id: 'flood_world_with_culture',
        text: '大举输出文化产业，让审美也服从于你',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -85 },
            { resource: 'influence', change: 18 },
          ],
        },
        preview: '当全世界都引用你的符号，你就无需频繁下令。',
      },
      {
        id: 'create_elite_foundations',
        text: '建立奖学金与基金会，培养未来代言人',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -60 },
            { resource: 'influence', change: 12 },
          ],
        },
        preview: '最稳定的统治，是让下一代自愿替你说话。',
      },
      {
        id: 'support_only_prestige_projects',
        text: '只投高端符号项目，维持神秘与距离',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'charisma', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -35 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '你不追求普及，只追求定义何为高贵。',
      },
    ],
    autoResolve: false,
    probability: 0.24,
    minAge: 45,
  },
  {
    id: 'world_influence_resistance_cell',
    stage: 'world_influence',
    type: 'negative',
    title: '反你的地下旗帜',
    description: '你曾以为普通人只会在你设计好的信息洪流里漂流，但一支由泄密者、被你压垮的旧盟友、失踪记者家属和前雇员组成的抵抗网络开始浮出水面。他们没有你的金钱，却有故事；没有你的军队，却有愤怒。更麻烦的是，他们愿意为推翻你而死。',
    choices: [
      {
        id: 'crush_resistance_brutally',
        text: '立刻肃清核心成员，连根拔起',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'mentality', change: -7 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -40 },
            { resource: 'influence', change: -8 },
          ],
          deathRisk: 0.08,
        },
        preview: '你能碾碎一群人，却碾不碎一个神话。',
      },
      {
        id: 'infiltrate_and_split_them',
        text: '渗透内部，制造分裂与互相猜忌',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'charisma', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -30 },
            { resource: 'influence', change: -3 },
          ],
          deathRisk: 0.04,
        },
        preview: '最优雅的镇压，是让他们先毁掉彼此。',
      },
      {
        id: 'offer_reforms_and_amnesty',
        text: '放出有限改革信号，削弱他们的道德旗帜',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'charisma', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -50 },
            { resource: 'influence', change: 6 },
          ],
          deathRisk: 0.02,
        },
        preview: '你让步了一寸，也许能换回整片沉默。',
      },
    ],
    autoResolve: false,
    probability: 0.2,
    unique: true,
    minAge: 46,
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 80 },
    ],
  },
  {
    id: 'world_influence_media_hackback',
    stage: 'world_influence',
    type: 'negative',
    title: '镜头反噬',
    description: '你扶植的几家媒体突然被同步入侵，尚未公开的操盘文档、编辑指令与内容降权名单被一夜之间挂满全网。观众第一次清晰看见，原来他们的愤怒和欢呼曾被脚本精确安排。你建造的是帝国，但帝国最怕的，往往是自己的档案馆开门。',
    choices: [
      {
        id: 'deny_everything',
        text: '全面否认，称其为敌对伪造行动',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'mentality', change: -5 },
          ],
          resourceEffects: [
            { resource: 'influence', change: -10 },
            { resource: 'assets', change: -25 },
          ],
        },
        preview: '足够多的人相信时，谎言依旧有生命。',
      },
      {
        id: 'purge_the_editors',
        text: '清洗编辑链条，重建绝对忠诚体系',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'charisma', change: -3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -45 },
            { resource: 'influence', change: -6 },
          ],
        },
        preview: '你保住机器，却让每个齿轮都开始害怕。',
      },
      {
        id: 'rebrand_the_network',
        text: '主动重组品牌，假装这是一场进化',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -50 },
            { resource: 'influence', change: -4 },
          ],
        },
        preview: '旧面孔死去，新面孔继续讲同样的故事。',
      },
    ],
    autoResolve: false,
    probability: 0.18,
    minAge: 46,
    conditions: [
      { type: 'flag', target: 'media_empire', operator: '==', value: 'true' },
    ],
  },
  {
    id: 'world_influence_space_sabotage',
    stage: 'world_influence',
    type: 'negative',
    title: '轨道事故疑云',
    description: '你最新一枚关键载荷在升空后失联，保险公司与情报分析师却几乎同时暗示：这不像事故，更像一次被精确设计的警告。太空看似遥远纯净，实际上不过是另一处不会留下指纹的战场。有人不希望你把权力带上轨道。',
    choices: [
      {
        id: 'retaliate_covertly',
        text: '锁定幕后黑手，以隐秘行动回敬',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'intelligence', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -60 },
            { resource: 'influence', change: 5 },
            { resource: 'techPoints', change: -5 },
          ],
        },
        preview: '太空没有法律，只有足够精准的报复。',
      },
      {
        id: 'harden_the_program',
        text: '升级安保与冗余，继续推进计划',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -80 },
            { resource: 'techPoints', change: 6 },
          ],
        },
        preview: '你没能阻止第一次失手，但会让第二次变贵。',
      },
      {
        id: 'pause_publicly',
        text: '公开暂停项目，暗中等待反制窗口',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'ambition', change: -3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: -5 },
          ],
        },
        preview: '退一步不是结束，只是让敌人先暴露位置。',
      },
    ],
    autoResolve: false,
    probability: 0.14,
    minAge: 49,
    conditions: [
      { type: 'flag', target: 'space_program', operator: '==', value: 'true' },
    ],
  },
  {
    id: 'world_influence_shadow_summit',
    stage: 'world_influence',
    type: 'neutral',
    title: '零号峰会',
    description: '你召集了一场不存在于任何日程表上的会议。到场的有国家安全顾问、王室基金继承人、平台巨头、能源寡头与几位从不在公开场合露面的中间人。没有人记录会议纪要，因为你们今天讨论的不是合作项目，而是未来十年的世界分配表。',
    choices: [
      {
        id: 'draft_new_power_compact',
        text: '推动达成影子协定，重划势力版图',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 16 },
            { resource: 'assets', change: 25 },
          ],
        },
        preview: '世界不会知道谁签了字，却会活在条款之中。',
      },
      {
        id: 'collect_secrets_not_signatures',
        text: '不急着立约，先收集每个人的把柄',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '真正的合约从不写在纸上，而写在恐惧里。',
      },
      {
        id: 'keep_it_symbolic',
        text: '只展示你的召集力，不推动任何实质承诺',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '有时候让他们看到你能召集谁，就已经够了。',
      },
    ],
    autoResolve: false,
    probability: 0.21,
    minAge: 47,
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 85 },
    ],
  },
]
