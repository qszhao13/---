import type { Attributes, Character, FamilyWealth, Gender, Resources } from '../types/game'
import { birthData } from '../data/births'

function randomNormal(mean: number, stddev: number): number {
  let u = 0, v = 0
  while (u === 0) u = Math.random()
  while (v === 0) v = Math.random()
  const num = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v)
  return mean + stddev * num
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)))
}

function weightedRandom<T extends { weight: number }>(items: T[]): T {
  const total = items.reduce((sum, item) => sum + item.weight, 0)
  let rand = Math.random() * total
  for (const item of items) {
    rand -= item.weight
    if (rand <= 0) return item
  }
  return items[items.length - 1]
}

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function useCharacter() {

  function generateCharacter(): Character {
    const gender: Gender = Math.random() < 0.5 ? 'male' : 'female'

    const country = weightedRandom(birthData.countries)
    const city = randomFrom(country.cities)

    const wealth = weightedRandom(birthData.familyWealth)

    const fatherOccupation = randomFrom(birthData.occupations)
    const motherOccupation = randomFrom(birthData.occupations)

    const name = generateName(gender, country.name)

    const baseAttrs: Attributes = {
      intelligence: clamp(randomNormal(50, 15), 10, 90),
      constitution: clamp(randomNormal(50, 15), 10, 90),
      charisma: clamp(randomNormal(50, 15), 10, 90),
      luck: clamp(randomNormal(50, 15), 10, 90),
      mentality: clamp(randomNormal(50, 15), 10, 90),
      ambition: clamp(randomNormal(50, 15), 10, 90),
    }

    if (wealth.attributeBonus) {
      for (const [key, val] of Object.entries(wealth.attributeBonus)) {
        baseAttrs[key as keyof Attributes] = clamp(
          baseAttrs[key as keyof Attributes] + val,
          1, 100
        )
      }
    }

    const familyIncome = randomInRange(wealth.familyIncomeRange[0], wealth.familyIncomeRange[1])

    const maxLifespan = Math.round(
      60 + (baseAttrs.constitution / 100) * 30 + (Math.random() * 15 - 5)
    )

    return {
      name,
      gender,
      birthCountry: country.name,
      birthCity: city,
      familyWealth: wealth.type as FamilyWealth,
      fatherOccupation,
      motherOccupation,
      attributes: baseAttrs,
      resources: {
        money: 0,
        energy: 100,
        connections: 0,
        assets: 0,
        equity: 100,
        influence: 0,
        techPoints: 0,
        militaryPower: 0,
        spaceEnergy: 0,
        minerals: 0,
        population: 0,
        colonies: 0,
        starSystems: 0,
        fleetSize: 0,
        alienAlliances: 0,
        civilizationLevel: 0,
      },
      age: 0,
      currentStage: 'baby',
      isAlive: true,
      maxLifespan,
      flags: [],
      education: '无',
      occupation: '无',
      spouse: null,
      company: null,
      subsidiaries: [],
      isImmortal: false,
      immortalityMethod: null,
      politicalRole: null,
      researchProjects: [],
      era: 1,
      spaceBases: [],
      dysonSphere: null,
      starShips: [],
      knownAliens: [],
      civilizationType: 0,
      galacticTitle: null,
      familyIncome,
      salary: 0,
      pension: 0,
      retireAge: 0,
      workYears: 0,
    }
  }

  function generateName(gender: Gender, country: string): string {
    if (country === '中国') {
      const surname = randomFrom(birthData.surnames)
      const givenNames = gender === 'male' ? birthData.maleNames : birthData.femaleNames
      const given = randomFrom(givenNames)
      return surname + given
    }

    const foreign = birthData.foreignNames[country]
    if (foreign) {
      const names = gender === 'male' ? foreign.male : foreign.female
      return randomFrom(names)
    }

    const fallback = birthData.foreignNames['美国']
    const names = gender === 'male' ? fallback.male : fallback.female
    return randomFrom(names)
  }

  function modifyAttribute(char: Character, attr: keyof Attributes, change: number) {
    char.attributes[attr] = clamp(char.attributes[attr] + change, 1, 100)
  }

  function modifyResource(char: Character, resource: keyof Resources, change: number) {
    char.resources[resource] = Math.max(0, char.resources[resource] + change)
  }

  return {
    generateCharacter,
    modifyAttribute,
    modifyResource,
  }
}
