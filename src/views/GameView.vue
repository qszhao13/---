<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/gameStore'
import { STAGE_ICONS, STAGE_LABELS } from '../types/game'
import GameHeader from '../components/GameHeader.vue'
import EventCard from '../components/EventCard.vue'
import AttributePanel from '../components/AttributePanel.vue'
import ResourcePanel from '../components/ResourcePanel.vue'
import CompanyPanel from '../components/CompanyPanel.vue'
import SpacePanel from '../components/SpacePanel.vue'
import AlienPanel from '../components/AlienPanel.vue'
import EraTransition from '../components/EraTransition.vue'
import TimelineBar from '../components/TimelineBar.vue'
import BirthAnimation from '../components/BirthAnimation.vue'
import EventLog from '../components/EventLog.vue'

const router = useRouter()
const store = useGameStore()

const phase = ref<'birth' | 'playing' | 'dying'>('birth')

onMounted(() => {
  if (!store.character) {
    const loaded = store.loadSavedGame()
    if (!loaded) {
      router.replace('/')
      return
    }
  }
  if (store.lifeEvents.length > 0) {
    phase.value = 'playing'
  }
})

const showStageTransition = ref(false)
const transitionStage = ref('')
const showEraTransition = ref(false)
const transitionEra = ref(0)
const eventAreaRef = ref<HTMLElement | null>(null)
let autoYearTimer: number | null = null

const character = computed(() => store.character)
const currentEvent = computed(() => store.currentEvent)
const lifeEvents = computed(() => store.lifeEvents)

const isAutoResolve = computed(() => store.isCurrentEventAuto)
const autoChoiceId = computed(() => store.autoSelectedChoiceId)

watch(() => store.stageTransition, (stage) => {
  if (stage) {
    transitionStage.value = stage
    showStageTransition.value = true
    setTimeout(() => {
      showStageTransition.value = false
      store.clearStageTransition()
    }, 1500 / store.autoSpeed)
  }
})

watch(() => store.eraTransition, (era) => {
  if (era) {
    transitionEra.value = era
    showEraTransition.value = true
  }
})

function onEraTransitionComplete() {
  showEraTransition.value = false
  store.clearEraTransition()
}

watch(() => store.lastRecord, (record) => {
  if (record) {
    phase.value = 'dying'
    setTimeout(() => {
      router.push('/review')
    }, 2500)
  }
})

watch(currentEvent, () => {
  nextTick(() => {
    eventAreaRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
})

// Auto year advancement
watch(
  [() => store.yearProcessed, () => store.currentEvent, () => store.isAutoMode, () => store.lastRecord, () => store.autoSpeed],
  ([yearDone, evt, autoMode, dead]) => {
    if (autoYearTimer) { clearTimeout(autoYearTimer); autoYearTimer = null }
    if (autoMode && yearDone && !evt && !dead && phase.value === 'playing') {
      autoYearTimer = window.setTimeout(() => {
        autoYearTimer = null
        store.processYear()
      }, 1500 / store.autoSpeed)
    }
  },
)

function onBirthStart() {
  phase.value = 'playing'
  store.processYear()
}

function onChoose(choiceId: string) {
  store.makeChoice(choiceId)
  setTimeout(() => {
    store.clearAttributeChanges()
  }, 1000)
}

function onAutoConfirm() {
  store.confirmAutoEvent()
  store.clearAttributeChanges()
}

function advanceYear() {
  store.processYear()
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Stage transition overlay -->
    <Transition name="stage-fade">
      <div
        v-if="showStageTransition"
        class="fixed inset-0 z-[100] bg-[#0f172a] flex items-center justify-center"
      >
        <div class="text-center animate-fade-in-up">
          <div class="text-5xl mb-4">{{ STAGE_ICONS[transitionStage as keyof typeof STAGE_ICONS] }}</div>
          <div class="text-2xl font-bold text-blue-400">{{ STAGE_LABELS[transitionStage as keyof typeof STAGE_LABELS] }}时代开始了</div>
          <div v-if="character" class="text-[#64748b] mt-2">{{ character.age }} 岁</div>
        </div>
      </div>
    </Transition>

    <!-- Era transition overlay -->
    <EraTransition
      :era="transitionEra"
      :visible="showEraTransition"
      :auto-speed="store.autoSpeed"
      @complete="onEraTransitionComplete"
    />

    <!-- Death overlay -->
    <Transition name="death-fade">
      <div
        v-if="phase === 'dying'"
        class="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
      >
        <div class="text-center animate-fade-in-up px-6">
          <div class="text-4xl mb-6">🕯️</div>
          <div class="text-lg text-[#94a3b8] leading-relaxed">
            {{ store.deathInfo?.description }}
          </div>
          <div class="mt-8 text-sm text-[#475569]">正在整理你的一生...</div>
        </div>
      </div>
    </Transition>

    <!-- Birth phase -->
    <div v-if="phase === 'birth' && character" class="flex-1">
      <div class="max-w-xl mx-auto">
        <BirthAnimation :character="character" @start="onBirthStart" />
      </div>
    </div>

    <!-- Playing phase -->
    <template v-if="phase === 'playing' && character">
      <GameHeader :character="character" :auto-mode="store.isAutoMode" :auto-speed="store.autoSpeed" @toggle-auto="store.toggleAutoMode" @cycle-speed="store.cycleAutoSpeed" />

      <div class="flex-1 overflow-y-auto pb-20">
        <div class="max-w-xl mx-auto px-4 py-4">
          <!-- Current event -->
          <div ref="eventAreaRef">
            <EventCard
              v-if="currentEvent"
              :event="currentEvent"
              :character="character"
              :is-auto-resolve="isAutoResolve"
              :auto-choice-id="autoChoiceId || undefined"
              :auto-mode="store.isAutoMode"
              :auto-speed="store.autoSpeed"
              @choose="onChoose"
              @skip="onAutoConfirm"
            />

            <!-- Manual mode: auto-resolve confirm button -->
            <div v-if="currentEvent && isAutoResolve && !store.isAutoMode" class="text-center mb-4">
              <button
                class="px-6 py-2 bg-[#334155] hover:bg-[#475569] text-[#94a3b8] rounded-lg text-sm transition-all"
                @click="onAutoConfirm"
              >
                继续 →
              </button>
            </div>
          </div>

          <!-- Manual mode: advance year button -->
          <div v-if="store.yearProcessed && !currentEvent && !store.lastRecord && !store.isAutoMode" class="text-center my-6">
            <button
              class="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold transition-all hover:scale-105 active:scale-95"
              @click="advanceYear"
            >
              ▶ 进入 {{ character.age + 1 }} 岁
            </button>
          </div>

          <!-- Auto mode: year advancing indicator -->
          <div v-if="store.yearProcessed && !currentEvent && !store.lastRecord && store.isAutoMode" class="text-center my-6">
            <div class="text-[#64748b] text-sm animate-pulse">即将进入 {{ character.age + 1 }} 岁...</div>
          </div>

          <!-- Attribute panel -->
          <AttributePanel
            :attributes="character.attributes"
            :changes="store.attributeChanges"
            class="mb-4"
          />

          <!-- Resource panel (Phase 2) -->
          <ResourcePanel
            :resources="character.resources"
            :has-company="!!character.company"
            class="mb-4"
          />

          <!-- Company panel (Phase 2) -->
          <CompanyPanel
            v-if="character.company"
            :company="character.company"
            class="mb-4"
          />

          <!-- Space panel (Phase 3) -->
          <SpacePanel
            v-if="character.era >= 4"
            :character="character"
            class="mb-4"
          />

          <!-- Alien panel (Phase 3) -->
          <AlienPanel
            v-if="character.knownAliens?.length > 0"
            :character="character"
            class="mb-4"
          />

          <!-- Event log -->
          <EventLog :events="lifeEvents" />
        </div>
      </div>

      <TimelineBar :age="character.age" :max-age="character.maxLifespan" :is-immortal="character.isImmortal" class="sticky bottom-0" />
    </template>
  </div>
</template>

<style scoped>
.stage-fade-enter-active { transition: opacity 0.3s ease; }
.stage-fade-leave-active { transition: opacity 0.5s ease; }
.stage-fade-enter-from, .stage-fade-leave-to { opacity: 0; }

.death-fade-enter-active { transition: opacity 1.5s ease; }
.death-fade-enter-from { opacity: 0; }
</style>
