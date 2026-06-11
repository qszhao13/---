import { defineStore } from 'pinia'
import { ref, computed, nextTick } from 'vue'
import type {
  Character, GameState, GameRecord, DeathCause, MoneyChange,
} from '../types/game'
import { useGameEngine } from '../composables/useGameEngine'
import { useEventSystem } from '../composables/useEventSystem'
import { useStorage } from '../composables/useStorage'

export const useGameStore = defineStore('game', () => {
  const engine = useGameEngine()
  const eventSystem = useEventSystem()
  const storage = useStorage()

  const state = ref<GameState>({
    character: null,
    currentEvents: [],
    lifeEvents: [],
    isPlaying: false,
    isPaused: false,
    triggeredEventIds: [],
    pendingEventIndex: 0,
    waitingForChoice: false,
    yearProcessed: false,
    pendingFollowUps: [],
    eventTriggerHistory: {},
  })

  const lastRecord = ref<GameRecord | null>(null)
  const stageTransition = ref<string | null>(null)
  const deathInfo = ref<{ cause: DeathCause, description: string } | null>(null)
  const attributeChanges = ref<Record<string, number>>({})
  const autoSelectedChoiceId = ref<string | null>(null)
  const isCurrentEventAuto = ref(false)
  const isAutoMode = ref(false)
  const autoSpeed = ref<1 | 2 | 4>(1)
  const eraTransition = ref<number | null>(null)
  const yearlyMoneyChanges = ref<MoneyChange[]>([])

  const character = computed(() => state.value.character)
  const isPlaying = computed(() => state.value.isPlaying)
  const currentEvent = computed(() => {
    const idx = state.value.pendingEventIndex
    if (idx < state.value.currentEvents.length) {
      return state.value.currentEvents[idx]
    }
    return null
  })
  const lifeEvents = computed(() => state.value.lifeEvents)
  const yearProcessed = computed(() => state.value.yearProcessed)
  const waitingForChoice = computed(() => state.value.waitingForChoice)

  function startNewGame() {
    const newState = engine.createNewGame()
    Object.assign(state.value, newState)
    lastRecord.value = null
    deathInfo.value = null
    stageTransition.value = null
    attributeChanges.value = {}
    autoSelectedChoiceId.value = null
    isCurrentEventAuto.value = false
  }

  function processYear() {
    if (!state.value.character || !state.value.isPlaying) return

    const prevStage = state.value.character.currentStage
    const prevEra = state.value.character.era
    const result = engine.advanceYear(state.value)
    yearlyMoneyChanges.value = result.moneyChanges

    // 插入退休事件记录
    if (result.retireRecord) {
      state.value.lifeEvents.push(result.retireRecord)
    }

    if (state.value.character.currentStage !== prevStage) {
      stageTransition.value = state.value.character.currentStage
    } else {
      stageTransition.value = null
    }

    if (state.value.character.era !== prevEra) {
      eraTransition.value = state.value.character.era
    } else {
      eraTransition.value = null
    }

    state.value.currentEvents = result.events
    state.value.pendingEventIndex = 0

    if (result.died && result.deathInfo) {
      deathInfo.value = result.deathInfo
    }

    if (result.events.length > 0) {
      state.value.yearProcessed = false
      showCurrentEvent()
    } else if (result.died && result.deathInfo) {
      insertYearlyIncomeRecord()
      state.value.yearProcessed = false
      finishGame(result.deathInfo.cause, result.deathInfo.description)
    } else {
      insertYearlyIncomeRecord()
      state.value.yearProcessed = false
      nextTick(() => {
        state.value.yearProcessed = true
      })
    }

    engine.saveProgress(state.value)
  }

  function showCurrentEvent() {
    const event = currentEvent.value
    if (!event || !state.value.character) return

    const isAdult = state.value.character.age >= 18
    const shouldAutoResolve = (event.autoResolve !== false && !isAdult) || event.choices.length === 0

    if (shouldAutoResolve) {
      isCurrentEventAuto.value = true
      if (event.choices.length > 0) {
        const choiceId = eventSystem.autoSelectChoice(event, state.value.character)
        autoSelectedChoiceId.value = choiceId || null
      } else {
        autoSelectedChoiceId.value = null
      }
      engine.applyAutoEvent(state.value, event)
      state.value.waitingForChoice = false
    } else {
      const availableChoices = engine.getFilteredChoices(event, state.value.character)
      if (availableChoices.length === 0) {
        isCurrentEventAuto.value = true
        autoSelectedChoiceId.value = null
        engine.applyAutoEvent(state.value, event)
        state.value.waitingForChoice = false
      } else {
        isCurrentEventAuto.value = false
        const choiceId = eventSystem.autoSelectChoice(event, state.value.character)
        autoSelectedChoiceId.value = choiceId || null
        state.value.waitingForChoice = true
      }
    }
  }

  function confirmAutoEvent() {
    autoSelectedChoiceId.value = null
    isCurrentEventAuto.value = false
    moveToNextEvent()
  }

  function makeChoice(choiceId: string) {
    const event = currentEvent.value
    if (!event || !state.value.character) return

    const choice = event.choices.find(c => c.id === choiceId)
    if (!choice) return

    const prevAttrs = { ...state.value.character.attributes }
    engine.applyChoice(state.value, event, choiceId)

    const changes: Record<string, number> = {}
    for (const key of Object.keys(prevAttrs) as (keyof typeof prevAttrs)[]) {
      const diff = state.value.character.attributes[key] - prevAttrs[key]
      if (diff !== 0) changes[key] = diff
    }
    attributeChanges.value = changes

    state.value.waitingForChoice = false
    moveToNextEvent()
  }

  function moveToNextEvent() {
    state.value.pendingEventIndex++
    if (state.value.pendingEventIndex < state.value.currentEvents.length) {
      showCurrentEvent()
    } else {
      insertYearlyIncomeRecord()
      state.value.yearProcessed = true
      if (deathInfo.value) {
        finishGame(deathInfo.value.cause, deathInfo.value.description)
      }
    }
  }

  function finishGame(cause: DeathCause, description: string) {
    const record = engine.endGame(state.value, cause, description)
    lastRecord.value = record
    state.value.isPlaying = false
  }

  function insertYearlyIncomeRecord() {
    if (yearlyMoneyChanges.value.length === 0 || !state.value.character) return
    const char = state.value.character
    state.value.lifeEvents.push({
      age: char.age,
      stage: char.currentStage,
      eventId: '_yearly_income',
      title: '年度收支',
      description: '',
      effects: {},
      moneyChanges: [...yearlyMoneyChanges.value],
    })
  }

  function migrateCharacter(char: Character): Character {
    return {
      ...char,
      company: char.company ?? null,
      subsidiaries: char.subsidiaries ?? [],
      isImmortal: char.isImmortal ?? false,
      immortalityMethod: char.immortalityMethod ?? null,
      politicalRole: char.politicalRole ?? null,
      researchProjects: char.researchProjects ?? [],
      era: char.era ?? 1,
      spaceBases: char.spaceBases ?? [],
      dysonSphere: char.dysonSphere ?? null,
      starShips: char.starShips ?? [],
      knownAliens: char.knownAliens ?? [],
      civilizationType: char.civilizationType ?? 0,
      galacticTitle: char.galacticTitle ?? null,
      familyIncome: char.familyIncome ?? (() => {
        const incomeMap: Record<string, number> = {
          poor: 3, lower_middle: 10, middle: 25,
          upper_middle: 60, rich: 200, ultra_rich: 1000,
        }
        return incomeMap[char.familyWealth] || 10
      })(),
      salary: char.salary ?? 0,
      pension: char.pension ?? 0,
      retireAge: char.retireAge ?? 0,
      workYears: char.workYears ?? 0,
      resources: {
        money: char.resources.money ?? 0,
        energy: char.resources.energy ?? 100,
        connections: char.resources.connections ?? 0,
        assets: char.resources.assets ?? 0,
        equity: char.resources.equity ?? 100,
        influence: char.resources.influence ?? 0,
        techPoints: char.resources.techPoints ?? 0,
        militaryPower: char.resources.militaryPower ?? 0,
        spaceEnergy: char.resources.spaceEnergy ?? 0,
        minerals: char.resources.minerals ?? 0,
        population: char.resources.population ?? 0,
        colonies: char.resources.colonies ?? 0,
        starSystems: char.resources.starSystems ?? 0,
        fleetSize: char.resources.fleetSize ?? 0,
        alienAlliances: char.resources.alienAlliances ?? 0,
        civilizationLevel: char.resources.civilizationLevel ?? 0,
      },
    }
  }

  function loadSavedGame(): boolean {
    const saved = storage.loadCurrentGame()
    if (saved && saved.isPlaying && saved.character) {
      saved.character = migrateCharacter(saved.character)
      if (!saved.pendingFollowUps) saved.pendingFollowUps = []
      if (!saved.eventTriggerHistory) saved.eventTriggerHistory = {}
      Object.assign(state.value, saved)
      state.value.currentEvents = []
      state.value.pendingEventIndex = 0
      state.value.waitingForChoice = false
      state.value.yearProcessed = true
      return true
    }
    return false
  }

  function getHistory(): GameRecord[] {
    return storage.getRecords()
  }

  function deleteHistory(id: string) {
    storage.deleteRecord(id)
  }

  function clearStageTransition() {
    stageTransition.value = null
  }

  function clearAttributeChanges() {
    attributeChanges.value = {}
  }

  function clearEraTransition() {
    eraTransition.value = null
  }

  function toggleAutoMode() {
    isAutoMode.value = !isAutoMode.value
    if (!isAutoMode.value) autoSpeed.value = 1
  }

  function cycleAutoSpeed() {
    const next: Record<1 | 2 | 4, 1 | 2 | 4> = { 1: 2, 2: 4, 4: 1 }
    autoSpeed.value = next[autoSpeed.value]
  }

  return {
    state,
    character,
    isPlaying,
    currentEvent,
    lifeEvents,
    yearProcessed,
    waitingForChoice,
    lastRecord,
    stageTransition,
    deathInfo,
    attributeChanges,
    autoSelectedChoiceId,
    isCurrentEventAuto,
    isAutoMode,
    autoSpeed,
    eraTransition,
    yearlyMoneyChanges,

    startNewGame,
    processYear,
    makeChoice,
    confirmAutoEvent,
    loadSavedGame,
    getHistory,
    deleteHistory,
    clearStageTransition,
    clearAttributeChanges,
    clearEraTransition,
    toggleAutoMode,
    cycleAutoSpeed,
  }
})
