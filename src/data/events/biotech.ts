import type { GameEvent } from '../../types/game'

export const biotechEvents: GameEvent[] = [
  {
    id: 'biotech_001',
    stage: 'biotech',
    type: 'critical',
    title: '永生路线抉择',
    description: '在连续数年的衰老机制研究后，你终于站到了分岔点前。端粒修复与基因编辑、血管级纳米维护集群、还是全脑连接组扫描后的意识上传，每一条路径都可能改写死亡的定义，也都可能吞噬你后半生的全部资源。',
    choices: [
      {
        id: 'route_gene_editing',
        text: '押注基因编辑路线，改写细胞衰老程序',
        effects: {
          specialFlag: 'immortality_gene',
          resourceEffects: [
            { resource: 'assets', change: -80 },
            { resource: 'techPoints', change: 12 },
            { resource: 'influence', change: 5 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 4 },
          ],
        },
        preview: '你将建立以基因修复为核心的永生方案。',
      },
      {
        id: 'route_nanobots',
        text: '押注纳米机器人路线，让身体进入可维护时代',
        effects: {
          specialFlag: 'immortality_nano',
          resourceEffects: [
            { resource: 'assets', change: -95 },
            { resource: 'techPoints', change: 15 },
            { resource: 'influence', change: 4 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 5 },
          ],
        },
        preview: '你将把人体视作一套可被持续维修的生物机器。',
      },
      {
        id: 'route_upload',
        text: '押注意识上传路线，把自我迁移出脆弱肉身',
        effects: {
          specialFlag: 'immortality_upload',
          resourceEffects: [
            { resource: 'assets', change: -70 },
            { resource: 'techPoints', change: 14 },
            { resource: 'influence', change: 6 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'ambition', change: 4 },
            { attribute: 'mentality', change: -3 },
          ],
        },
        preview: '你将追问一个危险问题：被复制的意识，还是不是“你”？',
      },
    ],
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 40 },
      { type: 'resource', target: 'assets', operator: '>=', value: 200 },
    ],
    probability: 0.85,
    unique: true,
    minAge: 35,
  },
  {
    id: 'biotech_002',
    stage: 'biotech',
    type: 'positive',
    title: '关键实验出现突破',
    description: '凌晨三点，培养皿中的细胞系在多轮应激测试后仍保持异常稳定。衰老标记蛋白的表达曲线第一次整体下移，像是时间被悄悄按慢了一格。整个实验室都意识到，这不是统计噪声。',
    choices: [
      {
        id: 'scale_up_breakthrough',
        text: '立即扩大样本量，验证突破是否可复制',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -40 },
            { resource: 'techPoints', change: 20 },
            { resource: 'influence', change: 8 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'ambition', change: 3 },
          ],
        },
        preview: '你将加速推进核心成果。',
      },
      {
        id: 'patent_first_breakthrough',
        text: '先锁定专利，再逐步公开数据',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 25 },
            { resource: 'techPoints', change: 12 },
            { resource: 'influence', change: 6 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 3 },
          ],
        },
        preview: '你在科学与资本之间找到了一个平衡点。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 55 },
    ],
    probability: 0.52,
    unique: true,
    minAge: 36,
  },
  {
    id: 'biotech_003',
    stage: 'biotech',
    type: 'negative',
    title: '关键实验全面失效',
    description: '你最看重的一批实验体在第七周同时出现不可逆退化。先前漂亮的数据像被海水抹去的沙图，复盘后只剩一连串昂贵的错误假设。投资人不懂科学细节，但他们看得懂失败。',
    choices: [
      {
        id: 'rebuild_protocol',
        text: '重做实验流程，查清每一个变量',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -60 },
            { resource: 'techPoints', change: 8 },
            { resource: 'influence', change: -5 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'mentality', change: -6 },
          ],
        },
        preview: '代价沉重，但你能从失败中提取有效信息。',
      },
      {
        id: 'pause_and_regroup',
        text: '暂停主线项目，保住团队士气',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -35 },
            { resource: 'techPoints', change: -6 },
            { resource: 'influence', change: -4 },
          ],
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'ambition', change: -5 },
          ],
        },
        preview: '你选择止损，但进度明显放缓。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'assets', operator: '>=', value: 180 },
    ],
    probability: 0.42,
    unique: true,
    minAge: 36,
  },
  {
    id: 'biotech_004',
    stage: 'biotech',
    type: 'neutral',
    title: '竞争对手公布长生计划',
    description: '一家跨国生物集团在发布会上宣称，他们已在“可逆衰老干预”上取得决定性进展。你听得出对方话术里夸大的成分，但你也看得出，对方确实离终点不远。时间忽然有了敌意。',
    choices: [
      {
        id: 'accelerate_against_rival',
        text: '全面提速，不能让别人先定义永生',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -70 },
            { resource: 'techPoints', change: 15 },
            { resource: 'influence', change: 5 },
          ],
          attributeEffects: [
            { attribute: 'ambition', change: 6 },
            { attribute: 'mentality', change: -5 },
          ],
        },
        preview: '你选择与时间赛跑。',
      },
      {
        id: 'study_competitor_calmly',
        text: '拆解对方论文和专利，冷静应对',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -20 },
            { resource: 'techPoints', change: 10 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
        },
        preview: '你不急于表态，而是先看清对手真正走到了哪一步。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 60 },
    ],
    probability: 0.48,
    unique: true,
    minAge: 37,
  },
  {
    id: 'biotech_005',
    stage: 'biotech',
    type: 'neutral',
    title: '监管窗口短暂打开',
    description: '卫生与科技联合委员会开始受理“极限寿命延展项目”的特别备案。你可以提交完整伦理材料，争取合法豁免；也可以隐藏关键模块，把真正敏感的研究留在影子里继续。',
    choices: [
      {
        id: 'apply_formal_approval',
        text: '提交完整备案，争取正式批准',
        effects: {
          specialFlag: 'ethics_approved',
          resourceEffects: [
            { resource: 'assets', change: -25 },
            { resource: 'techPoints', change: 6 },
            { resource: 'influence', change: 12 },
          ],
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'intelligence', change: 2 },
          ],
        },
        preview: '合法路线更慢，但未来阻力会更小。',
      },
      {
        id: 'hide_core_modules',
        text: '表面合规，核心项目转入秘密研究',
        effects: {
          specialFlag: 'secret_research',
          resourceEffects: [
            { resource: 'assets', change: -35 },
            { resource: 'techPoints', change: 10 },
            { resource: 'influence', change: -5 },
          ],
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'mentality', change: -3 },
          ],
        },
        preview: '进度会更快，但你将长期活在监管阴影下。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'assets', operator: '>=', value: 260 },
      { type: 'resource', target: 'techPoints', operator: '>=', value: 65 },
    ],
    probability: 0.5,
    unique: true,
    minAge: 37,
  },
  {
    id: 'biotech_006',
    stage: 'biotech',
    type: 'neutral',
    title: '地下实验室的诱惑',
    description: '你的合规团队抱怨流程太慢，而一名安保主管递来另一份方案：在海外自由港搭建一座离岸实验室，所有真正敏感的人体修复模块都可以在那里进行。法律边界，在地图上突然变得模糊。',
    choices: [
      {
        id: 'expand_secret_research',
        text: '启用离岸实验室，把研究推进到监管之外',
        effects: {
          specialFlag: 'secret_research',
          resourceEffects: [
            { resource: 'assets', change: -55 },
            { resource: 'techPoints', change: 14 },
            { resource: 'influence', change: -8 },
          ],
          attributeEffects: [
            { attribute: 'ambition', change: 5 },
            { attribute: 'mentality', change: -5 },
          ],
        },
        preview: '你会换来速度，也会换来更大的曝光成本。',
      },
      {
        id: 'stay_within_regulation',
        text: '拒绝越线，继续在可审计框架内推进',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -20 },
            { resource: 'techPoints', change: 5 },
            { resource: 'influence', change: 8 },
          ],
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'intelligence', change: 1 },
          ],
        },
        preview: '你牺牲速度，换来更稳的社会授权。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'assets', operator: '>=', value: 300 },
    ],
    probability: 0.45,
    unique: true,
    minAge: 38,
  },
  {
    id: 'biotech_007',
    stage: 'biotech',
    type: 'negative',
    title: '实验室事故',
    description: '一次微型反应器校准错误导致递送载体在封闭舱内失控增殖，警报声像尖锐的心电图刺穿整层楼。你必须在保住数据、保住团队和保住自己之间，做出极不体面的选择。',
    choices: [
      {
        id: 'enter_lab_yourself',
        text: '亲自进入污染舱，抢救核心样本',
        effects: {
          deathRisk: 0.12,
          resourceEffects: [
            { resource: 'assets', change: -30 },
            { resource: 'techPoints', change: 10 },
            { resource: 'influence', change: 5 },
          ],
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'constitution', change: -6 },
            { attribute: 'mentality', change: -4 },
          ],
        },
        preview: '你可能救下项目，也可能被事故永久改写人生。',
      },
      {
        id: 'seal_and_report_accident',
        text: '立即封锁实验室，按流程报告事故',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -70 },
            { resource: 'techPoints', change: -5 },
            { resource: 'influence', change: -6 },
          ],
          attributeEffects: [
            { attribute: 'mentality', change: 1 },
            { attribute: 'intelligence', change: 1 },
          ],
        },
        preview: '你保住了底线，但要承受巨额损失。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 70 },
    ],
    probability: 0.36,
    unique: true,
    minAge: 38,
  },
  {
    id: 'biotech_008',
    stage: 'biotech',
    type: 'negative',
    title: '合作者背叛与数据泄漏',
    description: '你最信任的联合首席科学家突然离职，第二周，一份与你核心模型高度相似的演示文档出现在竞争机构的董事会资料里。你意识到，知识产权从来不靠理想主义保护。',
    choices: [
      {
        id: 'sue_and_lockdown',
        text: '立刻起诉并全面收紧数据权限',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -45 },
            { resource: 'techPoints', change: -4 },
            { resource: 'influence', change: 6 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'mentality', change: -5 },
          ],
        },
        preview: '你能止血，但团队氛围会变得冰冷。',
      },
      {
        id: 'counter_with_speed',
        text: '放弃纠缠，用更快的迭代压过去',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -65 },
            { resource: 'techPoints', change: 12 },
            { resource: 'influence', change: -5 },
          ],
          attributeEffects: [
            { attribute: 'ambition', change: 6 },
            { attribute: 'mentality', change: -6 },
          ],
        },
        preview: '你把愤怒转化成研发速度。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 20 },
    ],
    probability: 0.4,
    unique: true,
    minAge: 39,
  },
  {
    id: 'biotech_009',
    stage: 'biotech',
    type: 'neutral',
    title: '学术界的公开质疑',
    description: '顶级期刊组织了一场关于“永生研究是否仍属医学范畴”的公开辩论。有人称你在延长文明寿命，也有人指责你在制造富人的物种分层。台上是术语，台下是价值观的搏斗。',
    choices: [
      {
        id: 'debate_head_on',
        text: '亲自上台辩论，用数据回应伦理批评',
        effects: {
          resourceEffects: [
            { resource: 'influence', change: 10 },
            { resource: 'techPoints', change: 5 },
          ],
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'intelligence', change: 2 },
          ],
        },
        preview: '你将成为这场时代争论的正面人物。',
      },
      {
        id: 'publish_response_only',
        text: '不参加口水战，只发表正式回应论文',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -10 },
            { resource: 'techPoints', change: 8 },
            { resource: 'influence', change: 4 },
          ],
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
            { attribute: 'intelligence', change: 3 },
          ],
        },
        preview: '你把争议重新拉回可验证的证据层面。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 75 },
    ],
    probability: 0.5,
    unique: true,
    minAge: 39,
  },
  {
    id: 'biotech_010',
    stage: 'biotech',
    type: 'critical',
    title: '人体试验伦理抉择',
    description: '动物模型已逼近理论上限，人体试验成为无法绕开的门槛。伦理委员会要求更长观察期，投资人却在倒数季度财报。你知道，真正跨越死亡的技术，迟早要在人的身体里接受审判。',
    choices: [
      {
        id: 'self_experiment_trial',
        text: '亲自进行自体试验，承担全部未知风险',
        effects: {
          specialFlag: 'self_experiment',
          deathRisk: 0.15,
          resourceEffects: [
            { resource: 'assets', change: -30 },
            { resource: 'techPoints', change: 18 },
            { resource: 'influence', change: 12 },
          ],
          attributeEffects: [
            { attribute: 'ambition', change: 6 },
            { attribute: 'mentality', change: -8 },
            { attribute: 'constitution', change: -5 },
          ],
        },
        preview: '你可能成为历史第一人，也可能成为警示案例。',
      },
      {
        id: 'recruit_volunteers',
        text: '招募高额补偿志愿者，建立临床试验队列',
        effects: {
          specialFlag: 'volunteer_test',
          resourceEffects: [
            { resource: 'assets', change: -85 },
            { resource: 'techPoints', change: 15 },
            { resource: 'influence', change: -6 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 4 },
            { attribute: 'mentality', change: -4 },
          ],
        },
        preview: '数据更系统，但舆论和伦理压力会急速上升。',
      },
      {
        id: 'wait_for_ethics',
        text: '接受伦理审查，等待正式批准后再试验',
        effects: {
          specialFlag: 'ethics_approved',
          resourceEffects: [
            { resource: 'assets', change: -40 },
            { resource: 'techPoints', change: 8 },
            { resource: 'influence', change: 10 },
          ],
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'intelligence', change: 2 },
          ],
        },
        preview: '你失去一些时间，但赢得更稳妥的合法性。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 80 },
      { type: 'resource', target: 'assets', operator: '>=', value: 400 },
    ],
    probability: 0.78,
    unique: true,
    minAge: 40,
  },
  {
    id: 'biotech_011',
    stage: 'biotech',
    type: 'positive',
    title: '动物实验结果超预期',
    description: '长寿模型鼠在多器官功能、认知保持和肿瘤抑制上同时优于对照组，最惊人的是，它们在高龄阶段仍保持稳定学习能力。你的团队第一次看到“延寿”与“保留自我”并存的证据。',
    choices: [
      {
        id: 'replicate_in_primates',
        text: '把方案推进到灵长类模型',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -60 },
            { resource: 'techPoints', change: 20 },
            { resource: 'influence', change: 8 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 3 },
          ],
        },
        preview: '你距离临床现实又近了一大步。',
      },
      {
        id: 'attract_new_backers',
        text: '用数据说服新投资人加入',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 70 },
            { resource: 'techPoints', change: 10 },
            { resource: 'influence', change: 10 },
          ],
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 3 },
          ],
        },
        preview: '资本开始相信你不是疯子，而是先行者。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 70 },
    ],
    probability: 0.55,
    unique: true,
    minAge: 39,
  },
  {
    id: 'biotech_012',
    stage: 'biotech',
    type: 'negative',
    title: '研究资金断裂',
    description: '大型基金在宏观市场动荡中撤回了后续承诺，财务总监把现金流预测投到屏幕上时，整个会议室像被抽走了氧气。永生项目的燃烧速度，远比任何人愿意承认的更快。',
    choices: [
      {
        id: 'sell_noncore_assets',
        text: '出售非核心资产，保住主线研究',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -50 },
            { resource: 'techPoints', change: 8 },
            { resource: 'influence', change: -4 },
          ],
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: -5 },
          ],
        },
        preview: '你在流血中维持项目继续前行。',
      },
      {
        id: 'slash_team_budget',
        text: '缩减团队规模，降低月度开支',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 20 },
            { resource: 'techPoints', change: -10 },
            { resource: 'influence', change: -8 },
          ],
          attributeEffects: [
            { attribute: 'mentality', change: -6 },
            { attribute: 'intelligence', change: -3 },
          ],
        },
        preview: '账面好看了，科研速度却会明显下坠。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'assets', operator: '>=', value: 120 },
    ],
    probability: 0.44,
    unique: true,
    minAge: 40,
  },
  {
    id: 'biotech_013',
    stage: 'biotech',
    type: 'neutral',
    title: '是否发表核心突破',
    description: '你的团队已经完成一项足以震动整个衰老研究领域的结果。问题不在于它够不够重要，而在于你要不要现在发表。公开意味着声望、同行检验与监管关注；保密意味着先发优势和更大的不确定性。',
    choices: [
      {
        id: 'publish_now',
        text: '立即发表，让全世界知道你走到了哪里',
        effects: {
          resourceEffects: [
            { resource: 'techPoints', change: 10 },
            { resource: 'influence', change: 15 },
            { resource: 'assets', change: 20 },
          ],
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
        },
        preview: '你的名字将进入主流科学叙事。',
      },
      {
        id: 'keep_proprietary',
        text: '暂不发表，先把关键工艺封存在内部',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -10 },
            { resource: 'techPoints', change: 12 },
            { resource: 'influence', change: -4 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 3 },
          ],
        },
        preview: '你选择在沉默中继续领先。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 85 },
    ],
    probability: 0.5,
    unique: true,
    minAge: 41,
  },
  {
    id: 'biotech_014',
    stage: 'biotech',
    type: 'positive',
    title: '国际研究协作邀请',
    description: '几家顶尖实验室向你发来加密邀请，希望共同建设跨国衰老数据库与人体修复标准库。不同国家对永生的态度截然不同，但数据不会说谎，至少在它被政治重新命名之前。',
    choices: [
      {
        id: 'join_global_consortium',
        text: '加入国际联盟，共享底层数据',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -25 },
            { resource: 'techPoints', change: 18 },
            { resource: 'influence', change: 15 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'charisma', change: 3 },
          ],
        },
        preview: '你获得更大的数据库，也进入更复杂的国际舞台。',
      },
      {
        id: 'license_selectively',
        text: '有限合作，只交换对你有利的模块',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 35 },
            { resource: 'techPoints', change: 10 },
            { resource: 'influence', change: 8 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'ambition', change: 3 },
          ],
        },
        preview: '你保持独立，同时借力全球资源。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 25 },
      { type: 'resource', target: 'techPoints', operator: '>=', value: 90 },
    ],
    probability: 0.46,
    unique: true,
    minAge: 41,
  },
  {
    id: 'biotech_015',
    stage: 'biotech',
    type: 'critical',
    title: '永生研究完成',
    description: '你面前的监测屏同时显示出多项指标进入理论稳定区：衰老速率趋近零、器官修复效率保持高位、认知结构没有出现系统性崩解。你苦苦追逐多年的问题，终于不再是哲学命题，而是可执行的技术方案。',
    choices: [
      {
        id: 'complete_gene_immortality',
        text: '启动基因永生方案，让身体自行维持青春',
        requirements: [
          { type: 'flag', target: 'immortality_gene', operator: '==', value: 'true' },
        ],
        effects: {
          specialFlag: 'immortality_achieved',
          stageJump: 'immortal',
          resourceEffects: [
            { resource: 'assets', change: -120 },
            { resource: 'techPoints', change: 25 },
            { resource: 'influence', change: 15 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: 3 },
            { attribute: 'ambition', change: 4 },
          ],
        },
        preview: '你的肉身将被重写为近乎恒定的生物系统。',
      },
      {
        id: 'complete_nano_immortality',
        text: '启动纳米永生方案，让亿万机器持续修复你',
        requirements: [
          { type: 'flag', target: 'immortality_nano', operator: '==', value: 'true' },
        ],
        effects: {
          specialFlag: 'immortality_achieved',
          stageJump: 'immortal',
          resourceEffects: [
            { resource: 'assets', change: -150 },
            { resource: 'techPoints', change: 25 },
            { resource: 'influence', change: 12 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: 3 },
            { attribute: 'ambition', change: 6 },
          ],
        },
        preview: '你的生命将进入持续维护、持续更新的机械生理时代。',
      },
      {
        id: 'complete_upload_immortality',
        text: '启动上传永生方案，把自我迁移到新载体中',
        requirements: [
          { type: 'flag', target: 'immortality_upload', operator: '==', value: 'true' },
        ],
        effects: {
          specialFlag: 'immortality_achieved',
          stageJump: 'immortal',
          resourceEffects: [
            { resource: 'assets', change: -100 },
            { resource: 'techPoints', change: 25 },
            { resource: 'influence', change: 14 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 6 },
            { attribute: 'mentality', change: -4 },
            { attribute: 'ambition', change: 5 },
          ],
        },
        preview: '你将亲自回答“意识连续性”这道终极问题。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 120 },
      { type: 'resource', target: 'assets', operator: '>=', value: 500 },
      { type: 'resource', target: 'influence', operator: '>=', value: 35 },
    ],
    probability: 0.65,
    unique: true,
    minAge: 42,
  },
  {
    id: 'biotech_016',
    stage: 'biotech',
    type: 'negative',
    title: '研究中发现严重副作用',
    description: '长期观察数据显示，寿命延展并非没有代价。某些受试模型在获得近乎停滞的衰老速度后，出现了人格钝化、异常免疫风暴或不可控的细胞重编程倾向。你意识到，永生和“仍然是人”并不是自动绑定的。',
    choices: [
      {
        id: 'halt_and_redesign',
        text: '暂停项目，优先修复副作用机制',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -55 },
            { resource: 'techPoints', change: 10 },
            { resource: 'influence', change: -5 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -4 },
          ],
        },
        preview: '你延缓了成功，但也避免了更大的灾难。',
      },
      {
        id: 'bury_side_effects',
        text: '压下部分数据，继续向终点推进',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -15 },
            { resource: 'techPoints', change: 14 },
            { resource: 'influence', change: -10 },
          ],
          attributeEffects: [
            { attribute: 'ambition', change: 5 },
            { attribute: 'mentality', change: -8 },
          ],
        },
        preview: '你也许更快成功，但代价会在未来回来索债。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 95 },
    ],
    probability: 0.43,
    unique: true,
    minAge: 41,
  },
  {
    id: 'biotech_017',
    stage: 'biotech',
    type: 'neutral',
    title: '公众对永生研究分裂',
    description: '社交平台上，支持者称你在为人类争取第二纪元，反对者则说你在打开一个只属于富人的新物种门槛。你的实验室第一次真正感受到，科学突破从来不只发生在培养皿里，也发生在舆论场。',
    choices: [
      {
        id: 'launch_public_outreach',
        text: '公开科普，解释技术原理与可及性计划',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -15 },
            { resource: 'influence', change: 12 },
          ],
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'mentality', change: 2 },
          ],
        },
        preview: '你主动塑造公众叙事。',
      },
      {
        id: 'ignore_public_noise',
        text: '不理会舆论，把时间都留给实验室',
        effects: {
          resourceEffects: [
            { resource: 'techPoints', change: 8 },
            { resource: 'influence', change: -5 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 2 },
            { attribute: 'ambition', change: 3 },
          ],
        },
        preview: '你赢得效率，但把解释权交给了别人。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 15 },
    ],
    probability: 0.52,
    unique: true,
    minAge: 40,
  },
  {
    id: 'biotech_018',
    stage: 'biotech',
    type: 'neutral',
    title: '伦理委员会突击调查',
    description: '一封匿名举报信把你的项目送上了伦理委员会的突击审查名单。对方要求查看受试者招募流程、知情同意细节以及高风险实验记录。你知道，这不是一场技术评估，而是一场对边界感的审问。',
    choices: [
      {
        id: 'full_cooperation_investigation',
        text: '全面配合调查，交出完整材料',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -20 },
            { resource: 'influence', change: 10 },
          ],
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'intelligence', change: 1 },
          ],
        },
        preview: '你可能拖慢节奏，但会换来制度上的缓冲。',
      },
      {
        id: 'lawyer_up_and_delay',
        text: '启动法律团队，尽量拖延调查节奏',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -35 },
            { resource: 'techPoints', change: 5 },
            { resource: 'influence', change: -6 },
          ],
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: -4 },
          ],
        },
        preview: '你保住短期研发速度，但外界会更加怀疑。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'techPoints', operator: '>=', value: 85 },
    ],
    probability: 0.47,
    unique: true,
    minAge: 41,
  },
  {
    id: 'biotech_019',
    stage: 'biotech',
    type: 'positive',
    title: '顶尖人才加入团队',
    description: '一位曾在脑机接口、再生医学或纳米系统领域成名的科学家主动联系你，表示愿意放下体制内的稳定地位，参与这场“可能重写人类寿命上限”的计划。这样的人，往往能让一个项目少走数年的弯路。',
    choices: [
      {
        id: 'offer_generous_package',
        text: '开出高价与充分自主权，把人留下',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -45 },
            { resource: 'techPoints', change: 22 },
            { resource: 'influence', change: 10 },
          ],
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 2 },
          ],
        },
        preview: '你的团队核心能力会显著提升。',
      },
      {
        id: 'shared_vision_recruitment',
        text: '用愿景打动对方，以共同理想组建核心班底',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: -20 },
            { resource: 'techPoints', change: 15 },
            { resource: 'influence', change: 8 },
          ],
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 3 },
          ],
        },
        preview: '你吸引来的不只是雇员，而是信徒。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'influence', operator: '>=', value: 20 },
    ],
    probability: 0.49,
    unique: true,
    minAge: 39,
  },
  {
    id: 'biotech_020',
    stage: 'biotech',
    type: 'neutral',
    title: '永生专利归属之争',
    description: '随着项目逼近终点，法务团队提醒你：真正改变世界的，也许不是技术本身，而是谁拥有技术的分发权。你可以把专利牢牢握在手里，建立前所未有的生命垄断；也可以设置开放许可框架，让它更像文明基础设施。',
    choices: [
      {
        id: 'build_patent_monopoly',
        text: '集中专利控制权，建立高壁垒生命产业',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 80 },
            { resource: 'influence', change: -5 },
            { resource: 'techPoints', change: 5 },
          ],
          attributeEffects: [
            { attribute: 'ambition', change: 5 },
            { attribute: 'mentality', change: -3 },
          ],
        },
        preview: '你会更富有，但也更容易成为众矢之的。',
      },
      {
        id: 'open_license_framework',
        text: '建立有限开放许可，降低普及门槛',
        effects: {
          resourceEffects: [
            { resource: 'assets', change: 20 },
            { resource: 'influence', change: 15 },
            { resource: 'techPoints', change: 6 },
          ],
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: 3 },
          ],
        },
        preview: '你少赚一些，但会赢得更大的历史正当性。',
      },
    ],
    conditions: [
      { type: 'resource', target: 'assets', operator: '>=', value: 350 },
      { type: 'resource', target: 'techPoints', operator: '>=', value: 100 },
    ],
    probability: 0.41,
    unique: true,
    minAge: 42,
  },
]
