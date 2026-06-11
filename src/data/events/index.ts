import type { GameEvent } from '../../types/game'
import { babyEvents } from './baby'
import { kindergartenEvents } from './kindergarten'
import { primaryEvents } from './primary'
import { middleEvents } from './middle'
import { highEvents } from './high'
import { universityEvents } from './university'
import { graduateEvents } from './graduate'
import { phdEvents } from './phd'
import { careerEvents } from './career'
import { elderEvents } from './elder'
import { randomEvents } from './random'
import { chainEvents } from './chains'
import { careerEarlyEvents } from './career_early'
import { careerMidEvents } from './career_mid'
import { wealthBuildingEvents } from './wealth_building'
import { entrepreneurEvents } from './entrepreneur'
import { empireEvents } from './empire'
import { biotechEvents } from './biotech'
import { immortalEvents } from './immortal'
import { worldInfluenceEvents } from './world_influence'
import { worldDominationEvents } from './world_domination'
import { spacePioneerEvents } from './space_pioneer'
import { solarColonizerEvents } from './solar_colonizer'
import { dysonBuilderEvents } from './dyson_builder'
import { interstellarEvents } from './interstellar'
import { stellarColonizerEvents } from './stellar_colonizer'
import { galacticExpansionEvents } from './galactic_expansion'
import { galacticCoreEvents } from './galactic_core'
import { galacticEmperorEvents } from './galactic_emperor'

export function getAllEvents(): GameEvent[] {
  return [
    ...babyEvents,
    ...kindergartenEvents,
    ...primaryEvents,
    ...middleEvents,
    ...highEvents,
    ...universityEvents,
    ...graduateEvents,
    ...phdEvents,
    ...careerEvents,
    ...elderEvents,
    ...randomEvents,
    ...chainEvents,
    ...careerEarlyEvents,
    ...careerMidEvents,
    ...wealthBuildingEvents,
    ...entrepreneurEvents,
    ...empireEvents,
    ...biotechEvents,
    ...immortalEvents,
    ...worldInfluenceEvents,
    ...worldDominationEvents,
    ...spacePioneerEvents,
    ...solarColonizerEvents,
    ...dysonBuilderEvents,
    ...interstellarEvents,
    ...stellarColonizerEvents,
    ...galacticExpansionEvents,
    ...galacticCoreEvents,
    ...galacticEmperorEvents,
  ]
}
