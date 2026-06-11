import type {
  Character, CompanyIndustry, DeathCause, Effect, GameEvent, GameRecord,
  GameState, LifeEventRecord, MoneyChange, PendingFollowUp, SpaceBase,
} from '../types/game'
import { useCharacter } from './useCharacter'
import { useEventSystem } from './useEventSystem'
import { useStorage } from './useStorage'
import { getAllEvents } from '../data/events'
import { birthData } from '../data/births'

export function useGameEngine() {
  const { generateCharacter, modifyAttribute, modifyResource } = useCharacter()
  const {
    getStageForAge, getAvailableEvents, selectEvents,
    autoSelectChoice, resolveTextVariables, getFilteredChoices,
  } = useEventSystem()
  const { saveRecord, saveCurrentGame, clearCurrentGame } = useStorage()

  function createNewGame(): GameState {
    const character = generateCharacter()
    const state: GameState = {
      character,
      currentEvents: [],
      lifeEvents: [],
      isPlaying: true,
      isPaused: false,
      triggeredEventIds: [],
      pendingEventIndex: 0,
      waitingForChoice: false,
      yearProcessed: false,
      pendingFollowUps: [],
      eventTriggerHistory: {},
    }
    return state
  }

  function advanceYear(state: GameState): { events: GameEvent[], died: boolean, deathInfo?: { cause: DeathCause, description: string }, moneyChanges: MoneyChange[], retireRecord?: LifeEventRecord } {
    const char = state.character!
    char.age++

    updateCompany(char)
    checkImmortalityCompletion(char)
    applyAgeDecay(char)

    // 累计工龄
    if (char.salary > 0 && ['career', 'career_early', 'career_mid'].includes(char.currentStage)) {
      char.workYears++
    }

    const newStage = getStageForAge(char.age, char.flags, char)
    char.currentStage = newStage

    const phase2Stages = ['wealth_building', 'entrepreneur', 'empire']
    const phase3Stages = ['biotech', 'immortal', 'world_influence', 'world_domination']
    const phase4Stages: string[] = ['space_pioneer', 'solar_colonizer', 'dyson_builder', 'interstellar']
    const phase5Stages: string[] = ['stellar_colonizer', 'galactic_expansion', 'galactic_core', 'galactic_emperor']

    if (phase5Stages.includes(newStage)) char.era = 5
    else if (phase4Stages.includes(newStage)) char.era = 4
    else if (phase3Stages.includes(newStage)) char.era = 3
    else if (phase2Stages.includes(newStage)) char.era = 2

    const moneyResult = updateMoney(char)
    const moneyChanges = moneyResult.changes
    const retireRecord = moneyResult.retireRecord
    updateSpaceAssets(char)

    updateEducationLabel(char)

    const activatedFollowUps: GameEvent[] = []
    const remainingFollowUps: PendingFollowUp[] = []

    for (const pf of state.pendingFollowUps) {
      if (char.age >= pf.activateAtAge) {
        if (Math.random() < pf.probability) {
          const event = findEventById(pf.eventId)
          if (event) {
            activatedFollowUps.push(event)
          }
        }
      } else {
        remainingFollowUps.push(pf)
      }
    }
    state.pendingFollowUps = remainingFollowUps

    if (!state.eventTriggerHistory) state.eventTriggerHistory = {}
    const available = getAvailableEvents(char, state.triggeredEventIds, state.eventTriggerHistory)
    const events = selectEvents(available, 2)

    for (const followUpEvent of activatedFollowUps) {
      if (!events.find(e => e.id === followUpEvent.id)) {
        events.unshift(followUpEvent)
      }
    }

    events.forEach(e => {
      if (e.descriptionVariants && e.descriptionVariants.length > 0) {
        const variants = [e.description, ...e.descriptionVariants]
        e.description = variants[Math.floor(Math.random() * variants.length)]
      }
      e.description = resolveTextVariables(e.description, char)

      if (!state.triggeredEventIds.includes(e.id)) {
        state.triggeredEventIds.push(e.id)
      }
      if (!state.eventTriggerHistory[e.id]) state.eventTriggerHistory[e.id] = []
      state.eventTriggerHistory[e.id].push(char.age)
    })

    const deathCheck = checkDeath(char)
    if (deathCheck) {
      return { events, died: true, deathInfo: deathCheck, moneyChanges, retireRecord }
    }

    return { events, died: false, moneyChanges, retireRecord }
  }

  function applyChoice(state: GameState, event: GameEvent, choiceId: string) {
    const char = state.character!
    const choice = event.choices.find(c => c.id === choiceId)
    if (!choice) return

    applyEffects(char, choice.effects)

    processFollowUps(state, event, choiceId)

    const record: LifeEventRecord = {
      age: char.age,
      stage: char.currentStage,
      eventId: event.id,
      title: event.title,
      description: event.description,
      choiceId: choice.id,
      choiceText: choice.text,
      effects: choice.effects,
      moneyChanges: extractMoneyChanges(choice.effects, event.title),
    }
    state.lifeEvents.push(record)
  }

  function applyAutoEvent(state: GameState, event: GameEvent) {
    const char = state.character!
    let choiceId: string | undefined
    let choiceText: string | undefined
    let effects: Effect = {}

    if (event.choices.length > 0) {
      choiceId = autoSelectChoice(event, char)
      if (choiceId) {
        const choice = event.choices.find(c => c.id === choiceId)
        if (choice) {
          choiceText = choice.text
          effects = choice.effects
          applyEffects(char, effects)
        }
      }
    }

    const record: LifeEventRecord = {
      age: char.age,
      stage: char.currentStage,
      eventId: event.id,
      title: event.title,
      description: event.description,
      choiceId,
      choiceText,
      effects,
      moneyChanges: extractMoneyChanges(effects, event.title),
    }
    state.lifeEvents.push(record)

    processFollowUps(state, event, choiceId)
  }

  function extractMoneyChanges(effects: Effect, label: string): MoneyChange[] | undefined {
    if (!effects.resourceEffects) return undefined
    const changes: MoneyChange[] = []
    for (const re of effects.resourceEffects) {
      if (re.resource === 'money' && re.change !== 0) {
        changes.push({ label, amount: re.change })
      }
    }
    return changes.length > 0 ? changes : undefined
  }

  function applyEffects(char: Character, effects: Effect) {
    if (effects.attributeEffects) {
      for (const eff of effects.attributeEffects) {
        modifyAttribute(char, eff.attribute, eff.change)
      }
    }
    if (effects.resourceEffects) {
      for (const eff of effects.resourceEffects) {
        modifyResource(char, eff.resource, eff.change)
      }
    }
    if (effects.specialFlag && !char.flags.includes(effects.specialFlag)) {
      char.flags.push(effects.specialFlag)

      const universityFlags = ['top_985_admitted', 'first_tier_admitted', 'second_tier_admitted', 'top_university', 'normal_university', 'college']
      if (universityFlags.includes(effects.specialFlag)) {
        if (!char.flags.includes('in_university')) char.flags.push('in_university')
      }
      if (effects.specialFlag === 'grad_student') {
        if (!char.flags.includes('grad_student')) char.flags.push('grad_student')
      }
      if (effects.specialFlag === 'phd_student') {
        if (!char.flags.includes('phd_student')) char.flags.push('phd_student')
      }

      if (effects.specialFlag.startsWith('startup_') && !char.company) {
        const industryMap: Record<string, CompanyIndustry> = {
          'startup_ai': 'tech',
          'startup_ecom': 'tech',
          'startup_biotech': 'biotech',
          'startup_fintech': 'finance',
          'startup_energy': 'energy',
          'startup_media': 'media',
          'startup_pharma': 'pharma',
          'startup_manufacturing': 'manufacturing',
        }
        char.company = {
          id: Date.now().toString(36),
          name: generateCompanyName(char, effects.specialFlag),
          industry: industryMap[effects.specialFlag] || 'tech',
          stage: 'startup',
          valuation: 0.1,
          revenue: 0,
          employees: 5,
          reputation: 30,
          techLevel: Math.round(char.attributes.intelligence / 2),
        }
        if (!char.flags.includes('has_company')) char.flags.push('has_company')
      }

      if (effects.specialFlag.startsWith('build_base_')) {
        const baseConfig: Record<string, { name: string, location: SpaceBase['location'], type: SpaceBase['type'], production: number }> = {
          'build_base_moon_mining': { name: '月球采矿站', location: 'moon', type: 'mining', production: 10 },
          'build_base_moon_research': { name: '月球研究站', location: 'moon', type: 'research', production: 5 },
          'build_base_moon_colony': { name: '月球殖民地', location: 'moon', type: 'colony', production: 2 },
          'build_base_mars_colony': { name: '火星殖民地', location: 'mars', type: 'colony', production: 3 },
          'build_base_mars_research': { name: '火星研究站', location: 'mars', type: 'research', production: 8 },
          'build_base_asteroid_mining': { name: '小行星采矿站', location: 'asteroid_belt', type: 'mining', production: 20 },
          'build_base_jupiter_energy': { name: '木星能源站', location: 'jupiter_orbit', type: 'energy', production: 15 },
          'build_base_titan_colony': { name: '土卫六殖民地', location: 'titan', type: 'colony', production: 2 },
          'build_base_venus_colony': { name: '金星云城', location: 'venus_cloud', type: 'colony', production: 2 },
          'build_base_mercury_energy': { name: '水星太阳能站', location: 'mercury_solar', type: 'energy', production: 25 },
          'build_base_shipyard': { name: '轨道造船厂', location: 'jupiter_orbit', type: 'shipyard', production: 1 },
          'build_base_military': { name: '太空军事基地', location: 'mars', type: 'military', production: 0 },
        }
        const cfg = baseConfig[effects.specialFlag]
        if (cfg) {
          char.spaceBases.push({
            id: Date.now().toString(36) + Math.random().toString(36).slice(2, 4),
            name: cfg.name,
            location: cfg.location,
            type: cfg.type,
            level: 1,
            population: cfg.type === 'colony' ? 100 : 10,
            production: cfg.production,
          })
          if (!char.flags.includes('space_base')) char.flags.push('space_base')
        }
      }

      if (effects.specialFlag === 'start_dyson_sphere' && !char.dysonSphere) {
        char.dysonSphere = { progress: 1, energyOutput: 0, stage: 'planning' }
      }

      if (effects.specialFlag === 'launch_interstellar_ship') {
        const shipNames = ['远征号', '星辰号', '曙光号', '开拓者号', '方舟号', '银河号', '破晓号']
        char.starShips.push({
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 4),
          name: shipNames[Math.floor(Math.random() * shipNames.length)],
          type: char.flags.includes('warp_drive') ? 'warp_ship' : 'generation_ship',
          speed: char.flags.includes('warp_drive') ? 1.0 : 0.1,
          crew: 10000,
          destination: '半人马座α',
          arrivalAge: char.age + (char.flags.includes('warp_drive') ? 5 : 45),
          status: 'traveling',
        })
        if (!char.flags.includes('interstellar_travel')) char.flags.push('interstellar_travel')
      }
    }
    if (effects.salaryMultiplier !== undefined) {
      char.salary = Math.round(char.salary * effects.salaryMultiplier)
    }
    if (effects.salaryChange !== undefined) {
      char.salary = Math.max(0, char.salary + effects.salaryChange)
    }
    if (effects.stageJump) {
      char.currentStage = effects.stageJump
      if (effects.stageJump === 'graduate' && !char.flags.includes('grad_student')) {
        char.flags.push('grad_student')
      }
      if (effects.stageJump === 'phd' && !char.flags.includes('phd_student')) {
        char.flags.push('phd_student')
      }
      if (effects.stageJump === 'university' && !char.flags.includes('in_university')) {
        char.flags.push('in_university')
      }
    }
  }

  function processFollowUps(state: GameState, event: GameEvent, choiceId?: string) {
    if (!event.followUpEvents || !state.character) return

    for (const followUp of event.followUpEvents) {
      if (followUp.choiceId !== '*' && followUp.choiceId !== choiceId) continue

      const delay = followUp.delayYears[0] +
        Math.floor(Math.random() * (followUp.delayYears[1] - followUp.delayYears[0] + 1))
      const activateAtAge = state.character.age + delay

      state.pendingFollowUps.push({
        eventId: followUp.eventId,
        activateAtAge,
        probability: followUp.probability,
      })
    }
  }

  function findEventById(eventId: string): GameEvent | undefined {
    const allEvents = getAllEvents()
    return allEvents.find(e => e.id === eventId)
  }

  function updateSpaceAssets(char: Character) {
    if (!char.spaceBases || char.spaceBases.length === 0) return

    for (const base of char.spaceBases) {
      switch (base.type) {
        case 'mining':
          char.resources.minerals += base.production * base.level
          break
        case 'energy':
          char.resources.spaceEnergy += base.production * base.level
          break
        case 'colony':
          char.resources.population += base.population / 10000
          break
        case 'shipyard':
          char.resources.fleetSize += base.level * 0.1
          break
      }
    }

    char.resources.colonies = char.spaceBases.filter(b => b.type === 'colony').length

    if (char.dysonSphere) {
      const ds = char.dysonSphere
      if (ds.progress < 100) {
        const progressRate = Math.min(2, char.resources.minerals * 0.01 + char.resources.spaceEnergy * 0.005)
        ds.progress = Math.min(100, ds.progress + progressRate)
      }
      if (ds.progress >= 75) ds.stage = 'sphere'
      else if (ds.progress >= 40) ds.stage = 'ring'
      else if (ds.progress >= 10) ds.stage = 'swarm'

      ds.energyOutput = Math.pow(ds.progress / 100, 2) * 400000
      char.resources.spaceEnergy += ds.energyOutput

      if (ds.progress >= 100 && char.civilizationType < 2) {
        char.civilizationType = 2
      }
    }

    for (const ship of char.starShips) {
      if (ship.status === 'traveling' && char.age >= ship.arrivalAge) {
        ship.status = 'arrived'
        char.resources.starSystems++
      }
    }

    if (char.resources.starSystems >= 100000) char.civilizationType = 3
    else if (char.dysonSphere && char.dysonSphere.progress >= 100) char.civilizationType = 2
    else if (char.spaceBases.length > 0) char.civilizationType = Math.max(char.civilizationType, 1)

    char.resources.civilizationLevel = Math.min(100,
      char.civilizationType * 30 + char.resources.starSystems * 0.01
    )
  }

  function applyAgeDecay(char: Character) {
    if (char.isImmortal) return
    const age = char.age

    if (age >= 80) {
      modifyAttribute(char, 'constitution', -(2 + Math.floor(Math.random() * 2)))
      modifyAttribute(char, 'charisma', -(2 + Math.floor(Math.random() * 2)))
      modifyAttribute(char, 'intelligence', -(2 + Math.floor(Math.random() * 2)))
      modifyAttribute(char, 'mentality', -(1 + Math.floor(Math.random() * 2)))
      modifyAttribute(char, 'ambition', -(1 + Math.floor(Math.random() * 2)))
    } else if (age >= 70) {
      modifyAttribute(char, 'constitution', -(1 + Math.floor(Math.random() * 2)))
      modifyAttribute(char, 'charisma', -(1 + Math.floor(Math.random() * 2)))
      modifyAttribute(char, 'intelligence', -(1 + Math.floor(Math.random() * 2)))
      modifyAttribute(char, 'mentality', -1)
      modifyAttribute(char, 'ambition', -1)
    } else if (age >= 60) {
      modifyAttribute(char, 'constitution', -(1 + Math.floor(Math.random() * 2)))
      modifyAttribute(char, 'charisma', -(1 + Math.floor(Math.random() * 2)))
      modifyAttribute(char, 'intelligence', -1)
      modifyAttribute(char, 'ambition', -1)
    } else if (age >= 50) {
      modifyAttribute(char, 'constitution', -1)
      modifyAttribute(char, 'charisma', -1)
      if (Math.random() < 0.5) modifyAttribute(char, 'ambition', -1)
    } else if (age >= 40) {
      if (Math.random() < 0.5) modifyAttribute(char, 'constitution', -1)
      if (Math.random() < 0.5) modifyAttribute(char, 'ambition', -1)
    }
  }

  function updateMoney(char: Character): { changes: MoneyChange[], retireRecord?: LifeEventRecord } {
    const age = char.age
    const wealthType = char.familyWealth
    const wealthData = birthData.familyWealth.find(w => w.type === wealthType)
    if (!wealthData) return { changes: [] }

    if (age <= 2) return { changes: [] }

    const changes: MoneyChange[] = []

    if (age <= 17) {
      const [luckyMin, luckyMax] = wealthData.luckyMoneyRange
      const luckyMoney = Math.round(luckyMin + Math.random() * (luckyMax - luckyMin))
      if (['poor', 'lower_middle'].includes(wealthType) && Math.random() < 0.5) {
        if (luckyMoney > 0) changes.push({ label: '压岁钱（被妈妈没收）', amount: 0 })
      } else if (luckyMoney > 0) {
        char.resources.money += luckyMoney
        changes.push({ label: '压岁钱', amount: luckyMoney })
      }

      if (age >= 6) {
        const [pocketMin, pocketMax] = wealthData.pocketMoneyRange
        const basePocket = pocketMin + Math.random() * (pocketMax - pocketMin)
        const ageFactor = 1 + (age - 6) / 15
        const pocketMoney = Math.round(basePocket * ageFactor)
        if (pocketMoney > 0) {
          char.resources.money += pocketMoney
          changes.push({ label: '零花钱', amount: pocketMoney })
        }
      }
      return { changes }
    }

    if (['university', 'graduate', 'phd'].includes(char.currentStage)) {
      const tuitionMap: Record<string, [number, number]> = {
        university: [5000, 15000],
        graduate: [3000, 10000],
        phd: [0, 5000],
      }
      const [tMin, tMax] = tuitionMap[char.currentStage] || [0, 0]
      const tuition = Math.round(tMin + Math.random() * (tMax - tMin))
      if (tuition > 0) {
        char.resources.money -= tuition
        changes.push({ label: '学费', amount: -tuition })
      }

      if (wealthType !== 'poor') {
        const subsidy = Math.round(char.familyIncome * 1000)
        char.resources.money += subsidy
        changes.push({ label: '家庭补贴', amount: subsidy })
      }
      char.resources.money = Math.max(0, char.resources.money)
      return { changes }
    }

    if (char.era >= 3) return { changes }

    if (char.company && ['entrepreneur', 'empire'].includes(char.currentStage)) {
      const dividend = Math.round(char.company.revenue * (char.resources.equity / 100) * 0.1 * 100000000)
      char.resources.money += dividend
      changes.push({ label: '公司分红', amount: dividend })
      return { changes }
    }

    if (char.salary === 0 && char.pension === 0 && ['career', 'career_early', 'career_mid'].includes(char.currentStage)) {
      char.salary = getDefaultSalary(char)
    }

    // 退休触发
    let retireRecord: LifeEventRecord | undefined
    if (char.currentStage === 'elder' && char.pension === 0 && char.salary > 0) {
      char.pension = calculatePension(char)
      char.retireAge = char.age
      char.salary = 0

      let retireTitle: string
      let retireDesc: string
      const p = char.pension
      if (p >= 120000) {
        retireTitle = '光荣退休'
        retireDesc = '在单位办了退休手续，同事们送了一束花。领到了第一笔退休金，数目还不错，足够过上体面的晚年生活。几十年的辛苦工作总算有了回报，是时候好好享受生活了。'
      } else if (p >= 60000) {
        retireTitle = '正式退休'
        retireDesc = '办完退休手续走出单位大门，有些恍惚。退休金虽然比上班时少了不少，但省着点花也够用了。以后每天都是周末，想想也不赖。'
      } else if (p >= 30000) {
        retireTitle = '退休了'
        retireDesc = '退休金到账了，看着那个数字叹了口气——刚够基本开销，以后得精打细算了。买菜开始挑便宜的，出门能走路就不坐车。'
      } else {
        retireTitle = '勉强退休'
        retireDesc = '微薄的退休金让你不得不精打细算，每一分钱都要仔细盘算。好在住的地方不用花钱，但看病吃药的开销还是让人发愁。'
      }

      retireRecord = {
        age: char.age,
        stage: char.currentStage,
        eventId: '_retirement',
        title: retireTitle,
        description: retireDesc,
        effects: {},
        choiceId: 'retire',
        choiceText: `退休金：¥${p.toLocaleString()}/年（工龄${char.workYears}年）`,
      }
    }

    if (char.salary > 0) {
      const growthRate = 0.03 + char.attributes.intelligence * 0.0005 + Math.random() * 0.02
      char.salary = Math.round(char.salary * (1 + growthRate))
      char.resources.money += char.salary
      changes.push({ label: '工资收入', amount: char.salary })
      const expenseRate = getExpenseRate(char)
      const expense = Math.round(char.salary * expenseRate)
      char.resources.money -= expense
      changes.push({ label: '生活开支', amount: -expense })
      char.resources.money = Math.max(0, char.resources.money)
    }

    // 退休金收入
    if (char.pension > 0 && char.currentStage === 'elder') {
      if (char.age > char.retireAge) {
        const adjustRate = 0.01 + Math.random() * 0.01
        char.pension = Math.round(char.pension * (1 + adjustRate))
      }
      char.resources.money += char.pension
      changes.push({ label: '退休金', amount: char.pension })
      const expenseRate = getExpenseRate(char)
      const expense = Math.round(char.pension * expenseRate)
      char.resources.money -= expense
      changes.push({ label: '生活开支', amount: -expense })
      char.resources.money = Math.max(0, char.resources.money)
    }

    return { changes, retireRecord }
  }

  function getDefaultSalary(char: Character): number {
    let base: number
    if (char.education.includes('博士')) base = 100000 + Math.random() * 150000
    else if (char.education.includes('硕士') || char.education.includes('研究生')) base = 80000 + Math.random() * 100000
    else if (char.education.includes('本科') || char.education.includes('大学')) base = 60000 + Math.random() * 60000
    else if (char.education.includes('专科')) base = 40000 + Math.random() * 30000
    else base = 30000 + Math.random() * 20000

    const tier1 = ['北京', '上海', '广州', '深圳', '纽约', '洛杉矶', '旧金山', '东京', '伦敦']
    const tier2 = ['杭州', '成都', '武汉', '南京', '西安', '长沙', '苏州', '大阪', '西雅图', '芝加哥', '首尔', '悉尼', '墨尔本', '柏林', '慕尼黑']
    if (tier1.includes(char.birthCity)) base *= 1.5
    else if (tier2.includes(char.birthCity)) base *= 1.2
    else if (['农村', '乡村部落', '三线小城', '贫民窟', '北海道乡村'].includes(char.birthCity)) base *= 0.7

    base *= (0.8 + char.attributes.intelligence / 250)
    return Math.round(base)
  }

  function getExpenseRate(char: Character): number {
    let rate: number
    if (['career', 'career_early'].includes(char.currentStage)) {
      rate = 0.6 + Math.random() * 0.2
    } else if (char.currentStage === 'career_mid') {
      rate = 0.4 + Math.random() * 0.2
    } else if (char.currentStage === 'wealth_building') {
      rate = 0.2 + Math.random() * 0.2
    } else if (char.currentStage === 'elder') {
      rate = 0.3 + Math.random() * 0.2
    } else {
      rate = 0.5
    }
    if (char.flags.includes('house_owner')) rate += 0.2
    if (char.flags.includes('married')) rate += 0.3
    if (char.flags.includes('has_child')) rate += 0.2
    return Math.min(0.95, rate)
  }

  function calculatePension(char: Character): number {
    let replacementRate: number
    if (char.workYears >= 35) replacementRate = 0.70
    else if (char.workYears >= 25) replacementRate = 0.60
    else if (char.workYears >= 15) replacementRate = 0.50
    else replacementRate = 0.40

    const tier1 = ['北京', '上海', '广州', '深圳', '纽约', '洛杉矶', '旧金山', '东京', '伦敦']
    const tier2 = ['杭州', '成都', '武汉', '南京', '西安', '长沙', '苏州', '大阪', '西雅图', '芝加哥', '首尔', '悉尼', '墨尔本', '柏林', '慕尼黑']
    const rural = ['农村', '乡村部落', '三线小城', '贫民窟', '北海道乡村']

    let cityFactor: number
    if (tier1.includes(char.birthCity)) cityFactor = 1.3
    else if (tier2.includes(char.birthCity)) cityFactor = 1.1
    else if (rural.includes(char.birthCity)) cityFactor = 0.7
    else cityFactor = 1.0

    return Math.round(char.salary * replacementRate * cityFactor)
  }

  function checkDeath(char: Character): { cause: DeathCause, description: string } | null {
    const age = char.age
    const max = char.maxLifespan
    const constitution = char.attributes.constitution
    const luck = char.attributes.luck
    const mentality = char.attributes.mentality

    if (char.isImmortal) {
      if (char.resources.assets > 100) {
        const assassinRisk = 0.005 * (char.resources.assets / 1000)
        if (Math.random() < assassinRisk && luck < 60) {
          return { cause: 'assassination', description: `${char.name}在一次商务出行中遭遇了精心策划的暗杀...永生也无法抵挡人心的黑暗。` }
        }
      }
      if (age > 200) {
        const sideEffectRisk = 0.01
        if (Math.random() < sideEffectRisk) {
          return { cause: 'side_effect', description: `${char.name}的身体开始出现永生技术的排异反应，细胞加速衰变...即使是永生者也无法逃脱技术的局限。` }
        }
      }

      if (char.spaceBases && char.spaceBases.length > 0 && char.resources.spaceEnergy < 10) {
        if (Math.random() < 0.008) {
          return { cause: 'space_accident', description: `${char.name}所在的太空基地发生了灾难性的系统故障，能源供应中断导致生命维持系统失效...` }
        }
      }

      if (char.knownAliens && char.knownAliens.some(a => a.attitude === 'hostile')) {
        if (Math.random() < 0.005 && char.resources.fleetSize < 10) {
          return { cause: 'alien_attack', description: `一支敌对外星舰队对${char.name}的领地发动了毁灭性打击，防御力量不足以抵抗...` }
        }
      }

      if (char.resources.starSystems > 0) {
        if (Math.random() < 0.002 && luck < 40) {
          return { cause: 'stellar_disaster', description: `一场超新星爆发摧毁了${char.name}的核心星系，这场宇宙级灾变无人能幸免...` }
        }
      }

      return null
    }

    if (age <= 1 && constitution < 15 && Math.random() < 0.03) {
      return { cause: 'infant', description: `${char.name}因先天体质太弱，在${age}岁时不幸夭折。` }
    }

    let deathRate = 0
    if (age < max - 20) {
      deathRate = 0.001
    } else if (age < max - 10) {
      deathRate = 0.01
    } else if (age < max) {
      deathRate = 0.05
    } else {
      deathRate = 0.2 + (age - max) * 0.1
    }

    if (constitution < 15) {
      deathRate += 0.08
      if (age > 50) deathRate += 0.08
    } else if (constitution < 30) {
      deathRate += 0.03
      if (age > 50) deathRate += 0.03
    }

    if (mentality < 10) {
      deathRate += 0.06
    } else if (mentality < 25) {
      deathRate += 0.02
    }

    if (char.attributes.intelligence < 10 && age > 70) {
      deathRate += 0.03
    }

    if (luck < 15) {
      deathRate += 0.03
    } else if (luck < 25) {
      deathRate += 0.01
    }

    if (constitution < 20 && mentality < 20) {
      deathRate += 0.10
    }
    if (constitution < 15 && age > 75) {
      deathRate += 0.15
    }
    if (char.attributes.intelligence < 15 && luck < 20) {
      deathRate += 0.05
    }

    if (luck > 80) deathRate *= 0.5

    deathRate = Math.min(deathRate, 0.95)

    if (Math.random() < deathRate) {
      if (constitution < 15 && age > 50) {
        const descs = [
          `${char.name}长期体弱多病，身体终于撑不住了。`,
          `${char.name}器官功能衰竭，在睡梦中安静地离开了。`,
        ]
        return { cause: 'disease', description: descs[Math.floor(Math.random() * descs.length)] }
      }
      if (constitution < 20 && mentality < 20) {
        return { cause: 'natural', description: `身体和精神的双重衰退，让${char.name}的生命走到了尽头。` }
      }
      if (constitution < 15 && age > 75) {
        return { cause: 'natural', description: `${char.name}年迈体衰，安详地闭上了眼睛。` }
      }
      if (mentality < 10) {
        const descs = [
          `${char.name}心灰意冷，失去了活下去的意愿。`,
          `长期的孤独和抑郁压垮了${char.name}最后的防线。`,
        ]
        return { cause: 'depression', description: descs[Math.floor(Math.random() * descs.length)] }
      }
      if (char.attributes.intelligence < 10 && age > 70) {
        return { cause: 'accident', description: `${char.name}因严重失智，在一次外出中发生了意外。` }
      }
      if (luck < 15) {
        return { cause: 'accident', description: `${char.name}在${age}岁时遭遇意外事故，不幸离世。` }
      }
      if (age >= max) {
        return { cause: 'natural', description: `${char.name}在${age}岁时安详地离开了这个世界，走完了${char.gender === 'male' ? '他' : '她'}的一生。` }
      }
      return { cause: 'natural', description: `${char.name}在${age}岁时离开了这个世界。` }
    }

    if (char.resources.assets > 100) {
      const assassinRisk = 0.005 * (char.resources.assets / 1000)
      if (Math.random() < assassinRisk && luck < 60) {
        return { cause: 'assassination', description: `${char.name}在${age}岁时在一次商务出行中遭遇了精心策划的暗杀...` }
      }
    }

    return null
  }

  function endGame(state: GameState, deathCause: DeathCause, deathDescription: string): GameRecord {
    const char = state.character!
    char.isAlive = false
    state.isPlaying = false

    const record: GameRecord = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      character: { ...char },
      lifeEvents: [...state.lifeEvents],
      startTime: state.lifeEvents.length > 0 ? Date.now() - state.lifeEvents.length * 1000 : Date.now(),
      endTime: Date.now(),
      deathCause,
      deathDescription,
      finalAge: char.age,
      summary: generateLifeSummary(char, state.lifeEvents, deathCause, deathDescription),
    }

    saveRecord(record)
    clearCurrentGame()

    return record
  }

  function generateLifeSummary(
    char: Character, events: LifeEventRecord[],
    deathCause: DeathCause, deathDescription: string
  ): string {
    const parts: string[] = []
    const name = char.name
    const age = char.age
    const pronoun = char.gender === 'male' ? '他' : '她'

    if (char.isImmortal) {
      parts.push(`${name}超越了生死的界限，在${age}岁时依然行走于世间。`)
    } else if (deathCause === 'natural') {
      if (age >= 90) parts.push(`${name}走完了漫长而丰盈的${age}年，安详地离开了这个世界。`)
      else if (age >= 70) parts.push(`${name}走完了平凡而充实的一生，享年${age}岁。`)
      else parts.push(`${name}的人生在${age}岁画上了句号。`)
    } else if (deathCause === 'accident') {
      parts.push(`${name}的人生在${age}岁戛然而止——${deathDescription}`)
    } else if (deathCause === 'disease') {
      parts.push(`${name}与病魔抗争后，在${age}岁离开了这个世界。`)
    } else {
      parts.push(`${name}的故事在${age}岁落下帷幕。`)
    }

    const highlights: string[] = []

    if (char.era >= 5) {
      highlights.push(`${pronoun}从一个普通人成长为银河的主宰，将文明的火种播撒到了群星之间`)
    } else if (char.era >= 4) {
      highlights.push(`${pronoun}带领人类走出地球，在星辰大海中开拓了新的家园`)
    } else if (char.era >= 3) {
      highlights.push(`${pronoun}触碰了凡人的极限，在权力与科技的巅峰留下了自己的印记`)
    }

    if (char.company && char.company.valuation > 1000) {
      highlights.push(`一手缔造了价值超千亿的商业帝国「${char.company.name}」`)
    } else if (char.company) {
      highlights.push(`创办了自己的公司「${char.company.name}」，在商海中闯出了一片天`)
    }

    const wealthOrigin = char.familyWealth
    const maxAssets = Math.max(char.resources.assets, char.resources.money / 100000000)
    if ((wealthOrigin === 'poor' || wealthOrigin === 'lower_middle') && maxAssets > 100) {
      highlights.push(`从寒门走出，凭借自己的双手积累了亿万身家`)
    }

    if (char.education.includes('博士')) {
      highlights.push(`在学术的道路上攀登到了顶峰`)
    }

    if (char.spouse) {
      highlights.push(`与${char.spouse}相伴走过了人生的风雨`)
    }

    if (char.flags.includes('world_ruler')) {
      highlights.push(`站上了世界权力的巅峰`)
    } else if (char.politicalRole) {
      highlights.push(`在政坛上留下了自己的足迹`)
    }

    if (char.isImmortal && char.immortalityMethod) {
      const methodMap: Record<string, string> = {
        gene_editing: '基因编辑', nanobot: '纳米机器人', consciousness_upload: '意识上传',
      }
      highlights.push(`通过${methodMap[char.immortalityMethod] || '未知技术'}实现了永生`)
    }

    if (highlights.length === 0) {
      const avgAttr = (char.attributes.intelligence + char.attributes.constitution +
        char.attributes.charisma + char.attributes.luck +
        char.attributes.mentality + char.attributes.ambition) / 6
      if (avgAttr >= 70) {
        highlights.push(`虽然没有惊天动地的成就，但${pronoun}天资出众，活出了自己的精彩`)
      } else if (char.flags.includes('house_owner')) {
        highlights.push(`买了房、安了家，过上了踏实的日子`)
      } else {
        highlights.push(`没有大富大贵，但也算认认真真地过了这一辈子`)
      }
    }

    const selected = highlights.slice(0, 3)
    parts.push(selected.join('；') + '。')

    const positiveCount = events.filter(e => {
      const ev = e as LifeEventRecord & { type?: string }
      return ev.type === 'positive'
    }).length
    const negativeCount = events.filter(e => {
      const ev = e as LifeEventRecord & { type?: string }
      return ev.type === 'negative'
    }).length

    if (events.length < 10) {
      parts.push('平平淡淡，也是一种幸福。')
    } else if (positiveCount > negativeCount * 2) {
      parts.push('这一生，值了。')
    } else if (negativeCount > positiveCount) {
      parts.push('人生不易，但好在没有放弃。')
    } else {
      parts.push('酸甜苦辣，都是人生的滋味。')
    }

    return parts.join('')
  }

  function updateEducationLabel(char: Character) {
    switch (char.currentStage) {
      case 'primary': char.education = '小学'; break
      case 'middle': char.education = '初中'; break
      case 'high': char.education = '高中'; break
      case 'university': char.education = '大学在读'; break
      case 'graduate': char.education = '研究生在读'; break
      case 'phd': char.education = '博士在读'; break
      case 'career_early':
      case 'career_mid':
      case 'wealth_building':
      case 'entrepreneur':
      case 'empire':
      case 'biotech':
      case 'immortal':
      case 'world_influence':
      case 'world_domination':
      case 'space_pioneer':
      case 'solar_colonizer':
      case 'dyson_builder':
      case 'interstellar':
      case 'stellar_colonizer':
      case 'galactic_expansion':
      case 'galactic_core':
      case 'galactic_emperor':
      case 'career':
      case 'elder':
        if (char.flags.includes('phd_student') || char.flags.includes('academic')) char.education = '博士'
        else if (char.flags.includes('grad_student')) char.education = '硕士'
        else if (char.flags.includes('top_985_admitted') || char.flags.includes('first_tier_admitted') || char.flags.includes('top_university') || char.flags.includes('normal_university')) char.education = '本科'
        else if (char.flags.includes('second_tier_admitted') || char.flags.includes('college')) char.education = '专科'
        else if (char.flags.includes('no_degree')) char.education = '高中'
        break
    }
  }

  function updateCompany(char: Character) {
    if (!char.company) return

    const company = char.company

    const growthRate = 0.05
      + (char.attributes.intelligence - 50) * 0.002
      + (char.attributes.luck - 50) * 0.001
      + (Math.random() - 0.4) * 0.1

    company.valuation = Math.max(0.01, company.valuation * (1 + growthRate))
    company.revenue = company.valuation * (0.05 + Math.random() * 0.05)
    company.employees = Math.max(1, Math.round(company.employees * (1 + growthRate * 0.5)))

    if (company.valuation >= 1000) company.stage = 'conglomerate'
    else if (company.valuation >= 100) company.stage = 'listed'
    else if (company.valuation >= 10) company.stage = 'mature'
    else if (company.valuation >= 1) company.stage = 'growing'

    char.resources.assets = Math.floor(
      company.valuation * (char.resources.equity / 100)
    )
  }

  function checkImmortalityCompletion(char: Character): boolean {
    if (char.isImmortal) return true

    const hasResearchFlag =
      char.flags.includes('immortality_gene') ||
      char.flags.includes('immortality_nano') ||
      char.flags.includes('immortality_upload')

    const hasCompletedResearch = char.flags.includes('immortality_achieved')

    if (hasResearchFlag && hasCompletedResearch) {
      char.isImmortal = true
      char.maxLifespan = 999
      if (char.flags.includes('immortality_gene')) char.immortalityMethod = '基因编辑'
      else if (char.flags.includes('immortality_nano')) char.immortalityMethod = '纳米机器人'
      else if (char.flags.includes('immortality_upload')) char.immortalityMethod = '意识上传'
      return true
    }
    return false
  }

  function generateCompanyName(_char: Character, flag: string): string {
    const prefixes = ['星辰', '云端', '量子', '铁杉', '曙光', '蓝海', '极光', '天际', '深蓝', '光年']
    const techSuffixes = ['科技', '智能', '数据', '网络', '云计算']
    const bioSuffixes = ['生物', '基因', '医药', '生命科学']
    const finSuffixes = ['金融', '资本', '投资', '信托']
    const defaultSuffixes = ['集团', '企业', '控股']

    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)]
    let suffix: string
    if (flag.includes('ai') || flag.includes('ecom')) {
      suffix = techSuffixes[Math.floor(Math.random() * techSuffixes.length)]
    } else if (flag.includes('biotech') || flag.includes('pharma')) {
      suffix = bioSuffixes[Math.floor(Math.random() * bioSuffixes.length)]
    } else if (flag.includes('fintech')) {
      suffix = finSuffixes[Math.floor(Math.random() * finSuffixes.length)]
    } else {
      suffix = defaultSuffixes[Math.floor(Math.random() * defaultSuffixes.length)]
    }
    return prefix + suffix
  }

  function saveProgress(state: GameState) {
    saveCurrentGame(state)
  }

  return {
    createNewGame,
    advanceYear,
    applyChoice,
    applyAutoEvent,
    endGame,
    saveProgress,
    getFilteredChoices,
  }
}
