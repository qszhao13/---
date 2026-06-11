import type { GameEvent } from '../../types/game'

export const immortalEvents: GameEvent[] = [
  {
    id: 'immortal_001',
    stage: 'immortal',
    type: 'critical',
    title: '漫长黄昏里的名字',
    description: '第一百二十个冬天过去时，你站在墓园尽头，看着最后一个记得你童年乳名的人也沉入土中。风吹过碑林，像一场无边无际的点名，回答的人却越来越少。你忽然明白，永生最锋利的部分，不是不会死，而是要一遍遍目送爱的人学会告别你。',
    choices: [
      {
        id: 'share_with_family',
        text: '将永生技术分给家人，哪怕代价未知',
        effects: {
          specialFlag: 'shared_immortality',
          attributeEffects: [
            { attribute: 'mentality', change: -6 },
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -60 },
            { resource: 'techPoints', change: -10 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '你试图把爱从时间手里抢回来。',
      },
      {
        id: 'embrace_solitude',
        text: '接受孤独，把自己献给更长远的目标',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -10 },
            { attribute: 'ambition', change: 6 },
            { attribute: 'intelligence', change: 3 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: 12 },
            { resource: 'influence', change: 6 },
          ],
        },
        preview: '你把个人哀伤压成推动时代的燃料。',
      },
      {
        id: 'build_community',
        text: '建立永生者互助社群，让漫长岁月不再无声',
        effects: {
          specialFlag: 'immortal_community',
          attributeEffects: [
            { attribute: 'mentality', change: 4 },
            { attribute: 'charisma', change: 4 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -35 },
            { resource: 'influence', change: 12 },
          ],
        },
        preview: '你开始为同类搭一座不会老去的灯塔。',
      },
    ],
    autoResolve: false,
    probability: 0.45,
    unique: true,
    minAge: 120,
  },
  {
    id: 'immortal_002',
    stage: 'immortal',
    type: 'neutral',
    title: '两百年后的镜中人',
    description: '你翻开自己两百年前的日记，纸张已经发脆，字迹却还像另一个人的呼吸。那时的愤怒、热爱、羞耻和誓言，如今读来像隔着一条深海。你忽然怀疑，记忆连成的这个人，是否还配叫作同一个“我”。',
    choices: [
      {
        id: 'preserve_old_self',
        text: '定期重读旧档案，守住最初的自己',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 3 },
            { attribute: 'intelligence', change: 2 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: 6 },
          ],
        },
        preview: '你相信身份是可以被反复打磨和校准的。',
      },
      {
        id: 'accept_reinvention',
        text: '承认自己早已换了许多次灵魂',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 6 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 5 },
          ],
        },
        preview: '你把变化视作永生者真正的心跳。',
      },
      {
        id: 'construct_public_persona',
        text: '为不同世纪设计不同身份，把真我藏起来',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'mentality', change: -5 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -20 },
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '你开始像经营公司一样经营“自我”。',
      },
    ],
    autoResolve: false,
    probability: 0.4,
    unique: true,
    minAge: 180,
  },
  {
    id: 'immortal_003',
    stage: 'immortal',
    type: 'negative',
    title: '永生的维护手册',
    description: '不朽并不意味着稳定。你的细胞修复系统开始出现细微偏差，情绪迟钝、味觉偏移、昼夜节律紊乱，像是一座运转了太久的城市在深夜里轻微颤抖。医生说，永生从来不是礼物，而是一项终身维护工程。',
    choices: [
      {
        id: 'intensive_treatment',
        text: '投入大量资源，进行全套维护升级',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: 4 },
            { attribute: 'mentality', change: -3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -45 },
            { resource: 'techPoints', change: -8 },
          ],
        },
        preview: '你用财富为身体争取更多稳定年份。',
      },
      {
        id: 'self_experiment',
        text: '把副作用转化为研究项目，亲自试验修正方案',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -8 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: 14 },
            { resource: 'assets', change: -20 },
          ],
        },
        preview: '你把自己的身体变成了实验室。',
      },
      {
        id: 'ignore_side_effects',
        text: '压下不适，继续前进',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: -6 },
            { attribute: 'mentality', change: -6 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 5 },
          ],
        },
        preview: '你暂时赢了进度，却输给了身体的低语。',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    minAge: 110,
  },
  {
    id: 'immortal_004',
    stage: 'immortal',
    type: 'neutral',
    title: '不死药的定价',
    description: '终于，有人愿意为你的永生技术开出天价。董事会把名单递到你面前，排在最前面的是几位垂垂老矣的超级富豪；而实验室另一侧，年轻研究员问你，既然死亡是人类共同的命运，为什么生机不该也是共同的权利。',
    choices: [
      {
        id: 'sell_to_elites',
        text: '先卖给最富有的人，以利润推动技术迭代',
        effects: {
          specialFlag: 'immortality_commercial',
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'mentality', change: -4 },
          ],
          resourceEffects: [
            { resource: 'assets', change: 100 },
            { resource: 'influence', change: 10 },
            { resource: 'techPoints', change: 8 },
          ],
        },
        preview: '你让永生成了最昂贵的奢侈品。',
      },
      {
        id: 'open_access',
        text: '推动开放共享，让技术向公众释放',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 6 },
            { attribute: 'mentality', change: 4 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -35 },
            { resource: 'influence', change: 18 },
            { resource: 'techPoints', change: 5 },
          ],
        },
        preview: '你试图把奇迹从神坛搬回人间。',
      },
      {
        id: 'licensed_middle_path',
        text: '建立严格授权制度，缓慢放开应用',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'charisma', change: 2 },
          ],
          resourceEffects: [
            { resource: 'assets', change: 35 },
            { resource: 'influence', change: 9 },
            { resource: 'techPoints', change: 6 },
          ],
        },
        preview: '你在理想与秩序之间搭了一道窄桥。',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    unique: true,
    minAge: 130,
  },
  {
    id: 'immortal_005',
    stage: 'immortal',
    type: 'negative',
    title: '反永生者在街头举起火把',
    description: '城市中心的广场上，横幅像裂开的伤口一样飘动。人们高喊“死亡属于所有人”“不朽正在窃取未来”，你的画像被喷上黑漆，实验机构外开始出现示威者与匿名威胁信。你第一次意识到，活得太久也会成为一种政治原罪。',
    choices: [
      {
        id: 'public_debate',
        text: '走到台前，公开辩论永生的意义',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'mentality', change: -4 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 12 },
            { resource: 'assets', change: -15 },
          ],
        },
        preview: '你选择用语言而不是围墙回应恐惧。',
      },
      {
        id: 'go_underground',
        text: '撤离公开视野，转入地下网络',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -6 },
            { attribute: 'intelligence', change: 2 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -25 },
            { resource: 'techPoints', change: 10 },
            { resource: 'influence', change: -6 },
          ],
        },
        preview: '你让名字熄灯，让技术继续发光。',
      },
      {
        id: 'manipulate_media',
        text: '操纵舆论，把反对声音导向别处',
        requirements: [
          { type: 'flag', target: 'media_empire', operator: '==', value: 'true' },
        ],
        effects: {
          specialFlag: 'media_manipulation',
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: -8 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 16 },
            { resource: 'assets', change: -10 },
          ],
        },
        preview: '你学会让真相在镜头外慢慢蒸发。',
      },
    ],
    autoResolve: false,
    probability: 0.5,
    unique: true,
    minAge: 140,
  },
  {
    id: 'immortal_006',
    stage: 'immortal',
    type: 'neutral',
    title: '不会老去的人们也会结盟',
    description: '你收到一封没有邮戳的信，邀请你参加一场只属于永生者的闭门会谈。会场里的每个人都像时间的漏洞，有人温和得像旧图书馆，有人锋利得像新锻的刀。他们谈合作、谈势力边界，也谈在未来几百年里谁该站在山顶。',
    choices: [
      {
        id: 'form_alliance',
        text: '结成联盟，共享资源与情报',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 12 },
            { resource: 'techPoints', change: 8 },
          ],
        },
        preview: '你把个人的不朽接入了更大的网络。',
      },
      {
        id: 'stay_independent',
        text: '保持独立，不让任何同类知道你的底牌',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -3 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: 6 },
            { resource: 'influence', change: -4 },
          ],
        },
        preview: '你宁可慢一点，也不愿把命运交给联盟。',
      },
      {
        id: 'challenge_rivals',
        text: '暗中与竞争者争夺地盘与话语权',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'charisma', change: -3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 10 },
            { resource: 'militaryPower', change: 8 },
            { resource: 'assets', change: -20 },
          ],
        },
        preview: '永生并未终结斗争，只是把战线拉长。',
      },
    ],
    autoResolve: false,
    probability: 0.42,
    unique: true,
    minAge: 150,
  },
  {
    id: 'immortal_007',
    stage: 'immortal',
    type: 'negative',
    title: '记忆仓库过载',
    description: '两百多年的记忆开始彼此重叠。你会在清晨想起一张十九世纪的餐桌，却忘了昨天夜里对谁许过承诺；你能清楚记得某场百年前的雪，却记不起母亲临终前最后一句话。脑海像堆得太满的档案馆，门一开，纸页就四处飞散。',
    choices: [
      {
        id: 'digitize_memory',
        text: '建立外部记忆库，把人生分门别类保存',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -25 },
            { resource: 'techPoints', change: 10 },
          ],
        },
        preview: '你把心灵的一部分外包给机器。',
      },
      {
        id: 'erase_selectively',
        text: '主动删除部分痛苦记忆，为自己减负',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 6 },
            { attribute: 'intelligence', change: -4 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: -5 },
          ],
        },
        preview: '轻松一些了，但你也失去了一部分自己。',
      },
      {
        id: 'endure_memory_weight',
        text: '什么都不删，让所有记忆继续堆叠',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -12 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 5 },
          ],
        },
        preview: '你坚持完整，但完整本身就是一种负担。',
      },
    ],
    autoResolve: false,
    probability: 0.48,
    unique: true,
    minAge: 200,
  },
  {
    id: 'immortal_008',
    stage: 'immortal',
    type: 'neutral',
    title: '法律不知该把你归到哪一页',
    description: '档案局要求你解释：一个出生于两个世纪前、身份证明不断更新、遗产关系纠缠数代的人，究竟算“原告”“遗属”还是“历史异常个体”？法官摘下眼镜看着你，仿佛在看一部走下书架的法典漏洞。',
    choices: [
      {
        id: 'fight_in_court',
        text: '正面推动立法，争取永生者正式身份',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 15 },
            { resource: 'assets', change: -20 },
          ],
        },
        preview: '你试图把个人存在写进制度本身。',
      },
      {
        id: 'forge_new_identity',
        text: '继续伪造新身份，在制度边缘游走',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: -5 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -15 },
            { resource: 'influence', change: -3 },
          ],
        },
        preview: '你保住了自由，却让自己更加无名。',
      },
      {
        id: 'buy_legal_network',
        text: '组建律师与官僚网络，让规则为你转身',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 2 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -40 },
            { resource: 'influence', change: 12 },
          ],
        },
        preview: '你没有改变法律，只是让它先学会对你沉默。',
      },
    ],
    autoResolve: false,
    probability: 0.44,
    unique: true,
    minAge: 160,
  },
  {
    id: 'immortal_009',
    stage: 'immortal',
    type: 'negative',
    title: '当终点不再存在',
    description: '很多年以后，日历变成了没有边框的白纸。你可以做任何事，也因此没有哪件事显得非做不可。没有死亡在后面催促，意义感反而像被稀释的墨，越活越淡。你坐在高楼顶层，第一次认真思考：若生命没有句号，句子还算完整吗？',
    choices: [
      {
        id: 'seek_new_faith',
        text: '寻找新的信仰或宇宙秩序',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 5 },
            { attribute: 'charisma', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 6 },
          ],
        },
        preview: '你把空旷的时间交给更大的叙事。',
      },
      {
        id: 'devote_to_creation',
        text: '用创造填补虚无，持续建造新的文明成果',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 4 },
            { attribute: 'mentality', change: 2 },
            { attribute: 'intelligence', change: 3 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: 12 },
            { resource: 'assets', change: -10 },
          ],
        },
        preview: '你决定让作品替你解释存在的理由。',
      },
      {
        id: 'drift_aimlessly',
        text: '任由自己漂流，看看虚无会把你带到哪里',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -12 },
            { attribute: 'ambition', change: -6 },
          ],
          resourceEffects: [
            { resource: 'influence', change: -5 },
          ],
        },
        preview: '时间没有伤你，但空白正在慢慢蚕食你。',
      },
    ],
    autoResolve: false,
    probability: 0.46,
    unique: true,
    minAge: 190,
  },
  {
    id: 'immortal_010',
    stage: 'immortal',
    type: 'positive',
    title: '再次心动的能力',
    description: '你原以为爱这种事已经被岁月磨钝了。可那个人出现时，你还是会在对方转身时想起春天，还是会在深夜想把某句不重要的话说给对方听。问题只剩下一个：当你知道自己不会老去，你还敢不敢把一个会老去的人请进生命里。',
    choices: [
      {
        id: 'love_honestly',
        text: '坦白永生真相，认真开始这段关系',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 6 },
            { attribute: 'mentality', change: 4 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 6 },
          ],
        },
        preview: '你决定不再让爱只发生在安全距离之外。',
      },
      {
        id: 'keep_distance',
        text: '把情感停在门外，不让悲剧重演',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -6 },
            { attribute: 'intelligence', change: 1 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: 5 },
          ],
        },
        preview: '你保住了平静，也放走了可能的光。',
      },
      {
        id: 'offer_immortality_later',
        text: '先相爱，待时机成熟再分享永生',
        effects: {
          specialFlag: 'shared_immortality',
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'ambition', change: 2 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -30 },
            { resource: 'techPoints', change: -6 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '你把爱情和技术一起放上了赌桌。',
      },
    ],
    autoResolve: false,
    probability: 0.38,
    unique: true,
    minAge: 160,
  },
  {
    id: 'immortal_011',
    stage: 'immortal',
    type: 'neutral',
    title: '故乡已经不认识你了',
    description: '你重返出生的城市，却发现街道早已换了骨头。旧宅的位置立着玻璃塔，方言只剩零星音节，连河流都被重新塑了岸。世界没有恶意，它只是一路向前，把你熟悉的一切悄无声息地换成了新词。',
    choices: [
      {
        id: 'adapt_new_world',
        text: '认真学习新时代，重新长出一层皮肤',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 3 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: 8 },
            { resource: 'influence', change: 5 },
          ],
        },
        preview: '你允许自己一次次成为新人。',
      },
      {
        id: 'preserve_old_culture',
        text: '收集旧时代遗物，建立记忆档案馆',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -20 },
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '你开始替失去的人间保管昨日。',
      },
      {
        id: 'withdraw_from_society',
        text: '退回私人领地，不再强求理解这个时代',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -5 },
            { attribute: 'intelligence', change: -2 },
          ],
          resourceEffects: [
            { resource: 'influence', change: -6 },
            { resource: 'assets', change: 10 },
          ],
        },
        preview: '世界继续喧哗，而你决定关上门。',
      },
    ],
    autoResolve: false,
    probability: 0.43,
    unique: true,
    minAge: 170,
  },
  {
    id: 'immortal_012',
    stage: 'immortal',
    type: 'positive',
    title: '隐秘结社的门向你打开',
    description: '某个雨夜，一枚古老而陌生的徽记被放进你的书房。循着线索，你来到一处不存在于地图上的会所，见到一群和你一样被时间遗落的人。他们保存着世纪级的知识、资本与盟约，也保存着比王朝更漫长的耐心。',
    choices: [
      {
        id: 'join_secret_order',
        text: '加入他们，分享资源与古老承诺',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 14 },
            { resource: 'techPoints', change: 10 },
            { resource: 'assets', change: 20 },
          ],
        },
        preview: '你发现自己并不是唯一的例外。',
      },
      {
        id: 'steal_knowledge_leave',
        text: '只交换情报，不真正宣誓归属',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 4 },
            { attribute: 'mentality', change: -2 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: 12 },
            { resource: 'influence', change: 4 },
          ],
        },
        preview: '你带走了知识，也留下了戒备。',
      },
      {
        id: 'refuse_contact',
        text: '拒绝卷入更深层的永生者政治',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: 2 },
          ],
          resourceEffects: [
            { resource: 'influence', change: -3 },
          ],
        },
        preview: '你保住独立，但失去了一条更长的路。',
      },
    ],
    autoResolve: false,
    probability: 0.36,
    unique: true,
    minAge: 150,
  },
  {
    id: 'immortal_013',
    stage: 'immortal',
    type: 'negative',
    title: '你害怕自己会过时',
    description: '新一代永生技术在论坛里被讨论得沸沸扬扬，而你赖以长存的那套方案，忽然像一台还在工作的古董机器。你第一次感到真正的寒意：不是死亡逼近，而是被时代从核心位置慢慢挤到边缘。',
    choices: [
      {
        id: 'upgrade_body_stack',
        text: '全面升级技术栈，不惜代价追上最前沿',
        effects: {
          attributeEffects: [
            { attribute: 'constitution', change: 4 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -50 },
            { resource: 'techPoints', change: 12 },
          ],
        },
        preview: '你拒绝让自己成为活着的旧版本。',
      },
      {
        id: 'invest_in_successors',
        text: '资助年轻研究者，让他们替你延续领先地位',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 3 },
            { attribute: 'intelligence', change: 2 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -30 },
            { resource: 'techPoints', change: 8 },
            { resource: 'influence', change: 8 },
          ],
        },
        preview: '你学会通过别人保持自己的未来性。',
      },
      {
        id: 'deny_obsolescence',
        text: '否认焦虑，坚持旧体系仍然足够',
        effects: {
          attributeEffects: [
            { attribute: 'mentality', change: -8 },
            { attribute: 'ambition', change: -4 },
          ],
          resourceEffects: [
            { resource: 'techPoints', change: -6 },
            { resource: 'influence', change: -4 },
          ],
        },
        preview: '你暂时保住尊严，却听见身后时代的脚步越来越近。',
      },
    ],
    autoResolve: false,
    probability: 0.47,
    unique: true,
    minAge: 145,
  },
  {
    id: 'immortal_014',
    stage: 'immortal',
    type: 'positive',
    title: '你想留下比寿命更久的东西',
    description: '活得久并不自动等于留下痕迹。你看过太多王朝倒塌、公司消散、雕像风化，于是开始思考：在漫长生命之外，是否还需要一件能替你继续说话的作品，一种能在你沉默时仍改变世界的制度或遗产。',
    choices: [
      {
        id: 'build_foundation',
        text: '建立跨世纪基金会，缓慢塑造社会',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 4 },
            { attribute: 'mentality', change: 3 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -40 },
            { resource: 'influence', change: 15 },
          ],
        },
        preview: '你把个人意志铸成了一座长期运转的机构。',
      },
      {
        id: 'build_grand_archive',
        text: '修建人类记忆档案库，保存文明火种',
        effects: {
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'mentality', change: 4 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -35 },
            { resource: 'techPoints', change: 8 },
            { resource: 'influence', change: 10 },
          ],
        },
        preview: '你决定让自己成为文明的备份盘。',
      },
      {
        id: 'raise_successor_circle',
        text: '培养一批能理解你时间尺度的继承者',
        effects: {
          attributeEffects: [
            { attribute: 'charisma', change: 6 },
            { attribute: 'ambition', change: 3 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 12 },
            { resource: 'assets', change: -20 },
          ],
        },
        preview: '你开始把未来写进别人的骨血与理念里。',
      },
    ],
    autoResolve: false,
    probability: 0.39,
    unique: true,
    minAge: 175,
  },
  {
    id: 'immortal_015',
    stage: 'immortal',
    type: 'critical',
    title: '站到世界的幕前还是幕后一寸',
    description: '多年积累之后，你拥有的已不只是漫长生命，还有横跨多个领域的资本、技术与隐性影响力。几位国家级人物分别向你抛来试探，有人想要你的支持，有人害怕你的存在。你知道，再往前一步，你将不再只是时代的幸存者，而会成为时代的塑形者。',
    choices: [
      {
        id: 'prepare_public_influence',
        text: '公开布局全球影响力，正式进入世界棋盘',
        effects: {
          specialFlag: 'preparing_world_stage',
          attributeEffects: [
            { attribute: 'ambition', change: 6 },
            { attribute: 'charisma', change: 4 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 20 },
            { resource: 'assets', change: -30 },
            { resource: 'militaryPower', change: 8 },
          ],
        },
        preview: '你决定不再只观察历史，而要书写历史。',
      },
      {
        id: 'build_shadow_network',
        text: '先在幕后织网，让世界在不知不觉中偏向你',
        effects: {
          specialFlag: 'preparing_world_stage',
          attributeEffects: [
            { attribute: 'intelligence', change: 3 },
            { attribute: 'ambition', change: 4 },
            { attribute: 'mentality', change: -4 },
          ],
          resourceEffects: [
            { resource: 'influence', change: 16 },
            { resource: 'techPoints', change: 10 },
            { resource: 'assets', change: -20 },
          ],
        },
        preview: '你选择先让自己的名字消失，再让意志无处不在。',
      },
      {
        id: 'fortify_private_domain',
        text: '暂不入局，先巩固自己的领地与武备',
        effects: {
          attributeEffects: [
            { attribute: 'ambition', change: 3 },
            { attribute: 'mentality', change: 1 },
          ],
          resourceEffects: [
            { resource: 'assets', change: -15 },
            { resource: 'militaryPower', change: 12 },
            { resource: 'influence', change: 6 },
          ],
        },
        preview: '你知道真正的登场，往往始于漫长的蓄势。',
      },
    ],
    autoResolve: false,
    probability: 0.34,
    unique: true,
    minAge: 180,
  },
]
