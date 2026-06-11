import type { Character, Company, Condition, GameEvent, LifeStage } from '../types/game'
import { getAllEvents } from '../data/events'

const PHASE2_STAGE_ORDER: LifeStage[] = [
  'career_early', 'career_mid', 'wealth_building', 'entrepreneur',
  'empire', 'biotech', 'immortal', 'world_influence', 'world_domination',
  'space_pioneer', 'solar_colonizer', 'dyson_builder', 'interstellar',
  'stellar_colonizer', 'galactic_expansion', 'galactic_core', 'galactic_emperor',
]

const CAREER_SUB_STAGES: LifeStage[] = ['career_early', 'career_mid', 'wealth_building']

const WORLD_DOM_COMPAT_STAGES: LifeStage[] = [
  'space_pioneer', 'solar_colonizer', 'dyson_builder', 'interstellar',
  'stellar_colonizer', 'galactic_expansion', 'galactic_core', 'galactic_emperor',
]

export function useEventSystem() {

  function getStageForAge(age: number, flags: string[], character?: Character): LifeStage {
    if (age <= 2) return 'baby'
    if (age <= 5) return 'kindergarten'
    if (age <= 11) return 'primary'
    if (age <= 14) return 'middle'
    if (age <= 17) return 'high'
    if (flags.includes('phd_student') && age <= 27) return 'phd'
    if (flags.includes('grad_student') && age <= 24) return 'graduate'
    if (flags.includes('in_university') && age <= 21) return 'university'

    if (character) {
      const currentIdx = PHASE2_STAGE_ORDER.indexOf(character.currentStage)

      const checkStage = (stage: LifeStage, condition: boolean): LifeStage | null => {
        const idx = PHASE2_STAGE_ORDER.indexOf(stage)
        if (idx >= 0 && currentIdx > idx) return null
        return condition ? stage : null
      }

      const result =
        checkStage('galactic_emperor', flags.includes('galactic_ruler')) ||
        checkStage('galactic_core', character.resources.starSystems > 1000 && flags.includes('core_expedition')) ||
        checkStage('galactic_expansion', character.resources.starSystems > 100) ||
        checkStage('stellar_colonizer', character.resources.starSystems > 5) ||
        checkStage('interstellar', flags.includes('interstellar_travel')) ||
        checkStage('dyson_builder', !!character.dysonSphere && character.dysonSphere.progress > 0) ||
        checkStage('solar_colonizer', character.resources.colonies > 3) ||
        checkStage('space_pioneer', flags.includes('space_base')) ||
        checkStage('world_domination', flags.includes('world_ruler')) ||
        checkStage('world_influence', character.isImmortal && character.resources.influence > 80) ||
        checkStage('immortal', character.isImmortal) ||
        checkStage('biotech', character.resources.techPoints > 50 && character.resources.assets > 500) ||
        checkStage('empire', !!character.company && character.company.valuation > 1000) ||
        checkStage('entrepreneur', flags.includes('has_company')) ||
        checkStage('wealth_building', character.resources.money > 10000000 && age > 35 && age < 60) ||
        checkStage('career_mid', age > 30 && age < 60) ||
        checkStage('career_early', age < 60)

      if (result) return result
    }

    if (age >= 60) return 'elder'
    return 'career'
  }

  function getAvailableEvents(
    character: Character,
    triggeredIds: string[],
    eventTriggerHistory?: Record<string, number[]>
  ): GameEvent[] {
    const allEvents = getAllEvents()
    const stage = character.currentStage
    const age = character.age

    const result = allEvents.filter(event => {
      if (triggeredIds.includes(event.id)) {
        if (event.cooldown) {
          const history = eventTriggerHistory?.[event.id]
          if (history && history.length > 0) {
            const lastAge = history[history.length - 1]
            if (age - lastAge < event.cooldown) return false
          }
        } else if (!event.repeatable) {
          return false
        }
      }

      const stages = Array.isArray(event.stage) ? event.stage : [event.stage]
      const stageMatch = stages.includes(stage) ||
        (stages.includes('career') && CAREER_SUB_STAGES.includes(stage)) ||
        (stages.includes('world_domination') && WORLD_DOM_COMPAT_STAGES.includes(stage))
      if (!stageMatch) return false

      if (event.minAge !== undefined && age < event.minAge) return false
      if (event.maxAge !== undefined && age > event.maxAge) return false

      if (event.conditions) {
        if (!checkConditions(event.conditions, character)) return false
      }

      if (event.requireEvents && event.requireEvents.length > 0) {
        const allMet = event.requireEvents.every(id => triggeredIds.includes(id))
        if (!allMet) return false
      }

      if (event.excludeEvents && event.excludeEvents.length > 0) {
        const anyExcluded = event.excludeEvents.some(id => triggeredIds.includes(id))
        if (anyExcluded) return false
      }

      return true
    })

    return result
  }

  function selectEvents(available: GameEvent[], count: number = 2): GameEvent[] {
    const mandatory = available.filter(e => e.probability >= 1.0)
    const optional = available.filter(e => e.probability < 1.0)

    const selected = [...mandatory]

    const remaining = count - selected.length
    if (remaining > 0) {
      const passed = optional.filter(e => Math.random() < e.probability)
      shuffleArray(passed)
      selected.push(...passed.slice(0, remaining))
    }

    if (selected.length === 0 && optional.length > 0) {
      selected.push(optional[Math.floor(Math.random() * optional.length)])
    }

    return selected
  }

  function checkConditions(conditions: Condition[], character: Character): boolean {
    return conditions.every(cond => {
      const actual = getConditionValue(cond, character)
      if (actual === undefined) return false
      return compareValues(actual, cond.operator, cond.value)
    })
  }

  function getConditionValue(cond: Condition, char: Character): number | string | undefined {
    switch (cond.type) {
      case 'attribute':
        return char.attributes[cond.target as keyof typeof char.attributes]
      case 'resource':
        return char.resources[cond.target as keyof typeof char.resources]
      case 'flag':
        return char.flags.includes(cond.target) ? 'true' : 'false'
      case 'wealth':
        return char.familyWealth
      case 'age':
        return char.age
      case 'stage':
        return char.currentStage
      case 'company':
        if (!char.company) return undefined
        return char.company[cond.target as keyof Company] as number | string
      case 'era':
        return char.era
      case 'research': {
        const project = char.researchProjects?.find(p => p.category === cond.target)
        return project ? project.progress : 0
      }
    }
  }

  function compareValues(
    actual: number | string,
    operator: Condition['operator'],
    expected: number | string
  ): boolean {
    const a = typeof actual === 'string' ? actual : Number(actual)
    const b = typeof expected === 'string' ? expected : Number(expected)
    switch (operator) {
      case '>': return a > b
      case '<': return a < b
      case '>=': return a >= b
      case '<=': return a <= b
      case '==': return a == b
      case '!=': return a != b
    }
  }

  function getFilteredChoices(event: GameEvent, character: Character) {
    return event.choices.filter(choice => {
      if (!choice.requirements) return true
      return checkConditions(choice.requirements, character)
    })
  }

  function autoSelectChoice(event: GameEvent, character: Character): string | undefined {
    const available = getFilteredChoices(event, character)
    if (available.length === 0) return undefined

    const weights = available.map(choice => {
      let weight = 1
      if (choice.effects.attributeEffects) {
        for (const eff of choice.effects.attributeEffects) {
          const attrVal = character.attributes[eff.attribute]
          weight += attrVal / 50
        }
      }
      weight += Math.random() * 2
      return weight
    })

    const totalWeight = weights.reduce((s, w) => s + w, 0)
    let rand = Math.random() * totalWeight
    for (let i = 0; i < available.length; i++) {
      rand -= weights[i]
      if (rand <= 0) return available[i].id
    }
    return available[available.length - 1].id
  }

  function resolveTextVariables(text: string, character: Character): string {
    return text
      .replace(/\{name\}/g, character.name)
      .replace(/\{age\}/g, String(character.age))
      .replace(/\{city\}/g, character.birthCity)
      .replace(/\{country\}/g, character.birthCountry)
      .replace(/\{gender_pronoun\}/g, character.gender === 'male' ? '他' : '她')
      .replace(/\{father_job\}/g, character.fatherOccupation)
      .replace(/\{mother_job\}/g, character.motherOccupation)
      .replace(/\{wealth_desc\}/g, getWealthDescription(character.familyWealth))
      .replace(/\{education\}/g, character.education)
      .replace(/\{occupation\}/g, character.occupation)
  }

  function getWealthDescription(wealth: string): string {
    const map: Record<string, string> = {
      poor: '家境贫寒',
      lower_middle: '家境普通',
      middle: '家境小康',
      upper_middle: '家境殷实',
      rich: '家境富裕',
      ultra_rich: '家境显赫',
    }
    return map[wealth] || '家境一般'
  }

  return {
    getStageForAge,
    getAvailableEvents,
    selectEvents,
    checkConditions,
    getFilteredChoices,
    autoSelectChoice,
    resolveTextVariables,
  }
}

function shuffleArray<T>(arr: T[]) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
}
