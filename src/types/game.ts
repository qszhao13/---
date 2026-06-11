export type LifeStage =
  | 'baby'
  | 'kindergarten'
  | 'primary'
  | 'middle'
  | 'high'
  | 'university'
  | 'graduate'
  | 'phd'
  | 'career'
  | 'elder'
  | 'career_early'
  | 'career_mid'
  | 'wealth_building'
  | 'entrepreneur'
  | 'empire'
  | 'biotech'
  | 'immortal'
  | 'world_influence'
  | 'world_domination'
  | 'space_pioneer'
  | 'solar_colonizer'
  | 'dyson_builder'
  | 'interstellar'
  | 'stellar_colonizer'
  | 'galactic_expansion'
  | 'galactic_core'
  | 'galactic_emperor'

export type FamilyWealth = 'poor' | 'lower_middle' | 'middle' | 'upper_middle' | 'rich' | 'ultra_rich'

export type Gender = 'male' | 'female'

export type EventType = 'positive' | 'negative' | 'neutral' | 'critical'

export type DeathCause = 'natural' | 'disease' | 'accident' | 'overwork' | 'depression' | 'infant' | 'other'
  | 'assassination' | 'corporate_war' | 'experiment' | 'coup' | 'side_effect'
  | 'space_accident' | 'alien_attack' | 'stellar_disaster' | 'civilization_collapse' | 'black_hole'

export interface Attributes {
  intelligence: number
  constitution: number
  charisma: number
  luck: number
  mentality: number
  ambition: number
}

export interface AttributeEffect {
  attribute: keyof Attributes
  change: number
}

export interface ResourceEffect {
  resource: keyof Resources
  change: number
}

export interface Effect {
  attributeEffects?: AttributeEffect[]
  resourceEffects?: ResourceEffect[]
  stageJump?: LifeStage
  specialFlag?: string
  deathRisk?: number
  salaryChange?: number
  salaryMultiplier?: number
}

export interface Condition {
  type: 'attribute' | 'resource' | 'flag' | 'wealth' | 'age' | 'stage'
    | 'company' | 'era' | 'research'
  target: string
  operator: '>' | '<' | '>=' | '<=' | '==' | '!='
  value: number | string
}

export interface Choice {
  id: string
  text: string
  effects: Effect
  requirements?: Condition[]
  preview?: string
}

export interface FollowUp {
  choiceId: string
  eventId: string
  delayYears: [number, number]
  probability: number
}

export interface PendingFollowUp {
  eventId: string
  activateAtAge: number
  probability: number
}

export interface GameEvent {
  id: string
  stage: LifeStage | LifeStage[]
  type: EventType
  title: string
  description: string
  descriptionVariants?: string[]
  choices: Choice[]
  autoResolve?: boolean
  conditions?: Condition[]
  probability: number
  unique?: boolean
  repeatable?: boolean
  cooldown?: number
  minAge?: number
  maxAge?: number
  requireEvents?: string[]
  excludeEvents?: string[]
  followUpEvents?: FollowUp[]
}

export interface Resources {
  money: number
  energy: number
  connections: number
  assets: number
  equity: number
  influence: number
  techPoints: number
  militaryPower: number
  spaceEnergy: number
  minerals: number
  population: number
  colonies: number
  starSystems: number
  fleetSize: number
  alienAlliances: number
  civilizationLevel: number
}

export type CompanyIndustry =
  | 'tech' | 'biotech' | 'finance' | 'realestate'
  | 'manufacturing' | 'media' | 'military' | 'energy' | 'pharma'

export type CompanyStage =
  | 'startup' | 'growing' | 'mature' | 'listed' | 'conglomerate'

export interface Company {
  id: string
  name: string
  industry: CompanyIndustry
  stage: CompanyStage
  valuation: number
  revenue: number
  employees: number
  reputation: number
  techLevel: number
}

export type ResearchCategory =
  | 'gene_editing' | 'nanobots' | 'consciousness_upload'
  | 'anti_aging' | 'brain_computer' | 'cloning'

export interface ResearchProject {
  id: string
  name: string
  category: ResearchCategory
  progress: number
  requiredTechPoints: number
  effects: Effect
  breakthroughChance: number
}

export type SpaceLocation =
  | 'moon' | 'mars' | 'asteroid_belt' | 'jupiter_orbit'
  | 'titan' | 'venus_cloud' | 'mercury_solar'

export type BaseType =
  | 'mining' | 'research' | 'colony' | 'military' | 'shipyard' | 'energy'

export interface SpaceBase {
  id: string
  name: string
  location: SpaceLocation
  type: BaseType
  level: number
  population: number
  production: number
}

export interface DysonSphere {
  progress: number
  energyOutput: number
  stage: 'planning' | 'swarm' | 'ring' | 'sphere' | 'complete'
}

export type ShipType =
  | 'colony_ship' | 'exploration' | 'warship' | 'generation_ship' | 'warp_ship'

export interface StarShip {
  id: string
  name: string
  type: ShipType
  speed: number
  crew: number
  destination: string
  arrivalAge: number
  status: 'building' | 'traveling' | 'arrived' | 'lost'
}

export type AlienTrait =
  | 'warlike' | 'peaceful' | 'trader' | 'isolationist'
  | 'hive_mind' | 'silicon_based' | 'energy_being' | 'ancient'

export interface AlienCivilization {
  id: string
  name: string
  attitude: 'friendly' | 'neutral' | 'hostile' | 'unknown'
  techLevel: number
  territory: number
  traits: AlienTrait[]
}

export interface MoneyChange {
  label: string
  amount: number
}

export interface LifeEventRecord {
  age: number
  stage: LifeStage
  eventId: string
  title: string
  description: string
  choiceId?: string
  choiceText?: string
  effects: Effect
  moneyChanges?: MoneyChange[]
}

export interface Character {
  name: string
  gender: Gender
  birthCountry: string
  birthCity: string
  familyWealth: FamilyWealth
  fatherOccupation: string
  motherOccupation: string
  attributes: Attributes
  resources: Resources
  age: number
  currentStage: LifeStage
  isAlive: boolean
  maxLifespan: number
  flags: string[]
  education: string
  occupation: string
  spouse: string | null
  company: Company | null
  subsidiaries: Company[]
  isImmortal: boolean
  immortalityMethod: string | null
  politicalRole: string | null
  researchProjects: ResearchProject[]
  era: number
  spaceBases: SpaceBase[]
  dysonSphere: DysonSphere | null
  starShips: StarShip[]
  knownAliens: AlienCivilization[]
  civilizationType: number
  galacticTitle: string | null
  familyIncome: number
  salary: number
  pension: number
  retireAge: number
  workYears: number
}

export interface GameRecord {
  id: string
  character: Character
  lifeEvents: LifeEventRecord[]
  startTime: number
  endTime: number
  deathCause: DeathCause
  deathDescription: string
  finalAge: number
  summary: string
}

export interface GameState {
  character: Character | null
  currentEvents: GameEvent[]
  lifeEvents: LifeEventRecord[]
  isPlaying: boolean
  isPaused: boolean
  triggeredEventIds: string[]
  pendingEventIndex: number
  waitingForChoice: boolean
  yearProcessed: boolean
  pendingFollowUps: PendingFollowUp[]
  eventTriggerHistory: Record<string, number[]>
}

export const STAGE_AGE_MAP: Record<LifeStage, [number, number]> = {
  baby: [0, 2],
  kindergarten: [3, 5],
  primary: [6, 11],
  middle: [12, 14],
  high: [15, 17],
  university: [18, 21],
  graduate: [22, 24],
  phd: [25, 27],
  career: [22, 59],
  elder: [60, 120],
  career_early: [22, 30],
  career_mid: [30, 40],
  wealth_building: [35, 55],
  entrepreneur: [25, 200],
  empire: [30, 200],
  biotech: [35, 200],
  immortal: [40, 999],
  world_influence: [45, 999],
  world_domination: [50, 999],
  space_pioneer: [80, 999],
  solar_colonizer: [100, 999],
  dyson_builder: [150, 999],
  interstellar: [200, 999],
  stellar_colonizer: [300, 999],
  galactic_expansion: [500, 999],
  galactic_core: [800, 999],
  galactic_emperor: [1000, 999],
}

export const STAGE_LABELS: Record<LifeStage, string> = {
  baby: '婴幼儿',
  kindergarten: '幼儿园',
  primary: '小学',
  middle: '初中',
  high: '高中',
  university: '大学',
  graduate: '研究生',
  phd: '博士',
  career: '职场',
  elder: '老年',
  career_early: '初入职场',
  career_mid: '职场精英',
  wealth_building: '财富积累',
  entrepreneur: '创业者',
  empire: '商业帝国',
  biotech: '生物科技',
  immortal: '永生者',
  world_influence: '幕后之手',
  world_domination: '世界之主',
  space_pioneer: '太空先驱',
  solar_colonizer: '太阳系殖民',
  dyson_builder: '戴森球工程',
  interstellar: '星际航行',
  stellar_colonizer: '恒星殖民',
  galactic_expansion: '银河扩张',
  galactic_core: '银河核心',
  galactic_emperor: '银河之主',
}

export const STAGE_ICONS: Record<LifeStage, string> = {
  baby: '🍼',
  kindergarten: '🎒',
  primary: '📚',
  middle: '📖',
  high: '🎓',
  university: '🏫',
  graduate: '📜',
  phd: '🎯',
  career: '💼',
  elder: '🌅',
  career_early: '💼',
  career_mid: '📈',
  wealth_building: '💰',
  entrepreneur: '🚀',
  empire: '🏢',
  biotech: '🧬',
  immortal: '♾️',
  world_influence: '🌍',
  world_domination: '👑',
  space_pioneer: '🚀',
  solar_colonizer: '🪐',
  dyson_builder: '☀️',
  interstellar: '🛸',
  stellar_colonizer: '⭐',
  galactic_expansion: '🌌',
  galactic_core: '🔭',
  galactic_emperor: '👽',
}

export const WEALTH_LABELS: Record<FamilyWealth, string> = {
  poor: '贫困家庭',
  lower_middle: '普通家庭',
  middle: '小康家庭',
  upper_middle: '中产家庭',
  rich: '富裕家庭',
  ultra_rich: '顶级豪门',
}

export const ATTRIBUTE_ICONS: Record<keyof Attributes, string> = {
  intelligence: '🧠',
  constitution: '💪',
  charisma: '🎭',
  luck: '🍀',
  mentality: '💗',
  ambition: '🔥',
}

export const ATTRIBUTE_LABELS: Record<keyof Attributes, string> = {
  intelligence: '智力',
  constitution: '体质',
  charisma: '魅力',
  luck: '幸运',
  mentality: '心理',
  ambition: '野心',
}

export const ATTRIBUTE_RANK_LABELS: Record<keyof Attributes, [string, string, string, string, string]> = {
  intelligence: ['迟钝', '普通', '聪明', '睿智', '天才'],
  constitution: ['虚弱', '亚健康', '健康', '强壮', '铁人'],
  charisma:     ['路人', '普通', '有魅力', '迷人', '万人迷'],
  luck:         ['霉运缠身', '运气一般', '小有运气', '福星高照', '天选之人'],
  mentality:    ['崩溃边缘', '有些焦虑', '心态平和', '乐观开朗', '内心强大'],
  ambition:     ['佛系', '安于现状', '有上进心', '野心勃勃', '王者之心'],
}

export function getAttributeRank(attr: keyof Attributes, value: number): { label: string; tier: number } {
  const labels = ATTRIBUTE_RANK_LABELS[attr]
  if (value <= 20) return { label: labels[0], tier: 0 }
  if (value <= 40) return { label: labels[1], tier: 1 }
  if (value <= 60) return { label: labels[2], tier: 2 }
  if (value <= 80) return { label: labels[3], tier: 3 }
  return { label: labels[4], tier: 4 }
}
