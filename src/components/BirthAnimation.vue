<script setup lang="ts">
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import type { Character } from '../types/game'
import { WEALTH_LABELS, ATTRIBUTE_ICONS, ATTRIBUTE_LABELS, getAttributeRank } from '../types/game'
import { birthData } from '../data/births'

const props = defineProps<{
  character: Character
}>()

const emit = defineEmits<{
  start: []
}>()

interface SlotItem {
  label: string
  icon: string
  status: 'pending' | 'rolling' | 'locked'
  displayValue: string
}

const slots = ref<SlotItem[]>([
  { label: '性别', icon: '👤', status: 'pending', displayValue: '？？？' },
  { label: '国家', icon: '🌍', status: 'pending', displayValue: '？？？' },
  { label: '城市', icon: '📍', status: 'pending', displayValue: '？？？' },
  { label: '家境', icon: '🏠', status: 'pending', displayValue: '？？？' },
  { label: '姓名', icon: '✨', status: 'pending', displayValue: '？？？' },
])

const showParents = ref(false)
const showAttributes = ref(false)
const showResources = ref(false)
const showButton = ref(false)

const animatedAttrs = reactive({
  intelligence: 0,
  constitution: 0,
  charisma: 0,
  luck: 0,
  mentality: 0,
  ambition: 0,
})

const isSpinning = computed(() => slots.value.some(s => s.status !== 'locked'))

let aborted = false
const timerIds: number[] = []

function addTimeout(fn: () => void, ms: number) {
  timerIds.push(window.setTimeout(fn, ms))
}

function addInterval(fn: () => void, ms: number): number {
  const id = window.setInterval(fn, ms)
  timerIds.push(id)
  return id
}

function wait(ms: number): Promise<void> {
  return new Promise(r => addTimeout(r, ms))
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function rollSlot(index: number, pool: string[], finalValue: string): Promise<void> {
  return new Promise(resolve => {
    if (aborted) { resolve(); return }
    const slot = slots.value[index]
    slot.status = 'rolling'

    const fastId = addInterval(() => {
      slot.displayValue = pick(pool)
    }, 80)

    addTimeout(() => {
      clearInterval(fastId)
      if (aborted) { resolve(); return }

      const delays = [150, 220, 320, 450]
      let i = 0
      function step() {
        if (aborted) { resolve(); return }
        if (i < delays.length) {
          slot.displayValue = pick(pool)
          addTimeout(step, delays[i])
          i++
        } else {
          slot.displayValue = finalValue
          slot.status = 'locked'
          resolve()
        }
      }
      step()
    }, 900)
  })
}

function animateNumbers(): Promise<void> {
  return new Promise(resolve => {
    const keys = ['intelligence', 'constitution', 'charisma', 'luck', 'mentality', 'ambition'] as const
    const targets = props.character.attributes
    const duration = 1200
    const start = performance.now()

    function tick() {
      if (aborted) { resolve(); return }
      const t = Math.min((performance.now() - start) / duration, 1)
      const ease = 1 - Math.pow(1 - t, 3)
      for (const k of keys) animatedAttrs[k] = Math.round(targets[k] * ease)
      if (t < 1) requestAnimationFrame(tick)
      else resolve()
    }
    requestAnimationFrame(tick)
  })
}

onMounted(async () => {
  const c = props.character

  await rollSlot(0, ['男孩', '女孩'], c.gender === 'male' ? '男孩' : '女孩')
  if (aborted) return
  await wait(250)

  const countryNames = birthData.countries.map(x => x.name)
  await rollSlot(1, countryNames, c.birthCountry)
  if (aborted) return
  await wait(250)

  const cd = birthData.countries.find(x => x.name === c.birthCountry)
  const cityPool = cd ? cd.cities : [c.birthCity]
  await rollSlot(2, cityPool, c.birthCity)
  if (aborted) return
  await wait(250)

  const wealthLabels = birthData.familyWealth.map(w => w.label)
  await rollSlot(3, wealthLabels, WEALTH_LABELS[c.familyWealth])
  if (aborted) return
  showParents.value = true
  await wait(350)

  slots.value[4].status = 'rolling'
  slots.value[4].displayValue = c.name
  await wait(400)
  slots.value[4].status = 'locked'
  if (aborted) return
  await wait(500)

  showAttributes.value = true
  await animateNumbers()
  if (aborted) return
  await wait(350)

  showResources.value = true
  await wait(400)

  showButton.value = true
})

onUnmounted(() => {
  aborted = true
  for (const id of timerIds) { clearTimeout(id); clearInterval(id) }
})

function getAttrEntries() {
  const keys = ['intelligence', 'constitution', 'charisma', 'luck', 'mentality', 'ambition'] as const
  return keys.map(k => {
    const finalValue = props.character.attributes[k]
    const rank = getAttributeRank(k, finalValue)
    return {
      key: k,
      icon: ATTRIBUTE_ICONS[k],
      label: ATTRIBUTE_LABELS[k],
      value: animatedAttrs[k],
      finalValue,
      rankLabel: rank.label,
      tier: rank.tier,
    }
  })
}
</script>

<template>
  <div class="flex flex-col items-center gap-4 py-8 px-4">
    <!-- Header -->
    <div class="flex flex-col items-center gap-2 mb-2">
      <div class="text-5xl select-none" :class="isSpinning ? 'animate-spin-dice' : ''">🎲</div>
      <div
        class="text-sm tracking-widest transition-colors duration-500"
        :class="isSpinning ? 'text-blue-400 animate-pulse' : 'text-green-400'"
      >
        {{ isSpinning ? '投 胎 中 ...' : '命运已注定' }}
      </div>
    </div>

    <!-- Slot rows -->
    <div class="w-full max-w-xs space-y-2">
      <div
        v-for="(slot, i) in slots"
        :key="i"
        class="flex items-center gap-3 px-4 py-2.5 rounded-lg border transition-all duration-300"
        :class="{
          'border-[#1e293b] bg-[#0f172a]/60 opacity-40': slot.status === 'pending',
          'border-blue-500/50 bg-blue-500/5 shadow-[0_0_15px_rgba(59,130,246,0.12)]': slot.status === 'rolling',
          'border-green-500/30 bg-green-500/5 scale-confirm': slot.status === 'locked',
        }"
      >
        <span class="text-base w-5 text-center shrink-0">{{ slot.icon }}</span>
        <span class="text-xs text-[#64748b] w-8 shrink-0">{{ slot.label }}</span>
        <span
          class="flex-1 text-right transition-colors duration-200 truncate"
          :class="{
            'text-[#334155] text-sm': slot.status === 'pending',
            'text-blue-300 text-sm font-mono': slot.status === 'rolling',
            'text-[#e2e8f0] text-sm font-bold': slot.status === 'locked',
          }"
        >{{ slot.displayValue }}</span>
        <span
          class="w-4 text-center shrink-0 text-xs transition-opacity duration-300"
          :class="slot.status === 'locked' ? 'text-green-400 opacity-100' : 'opacity-0'"
        >✓</span>
      </div>

      <!-- Parents info -->
      <transition name="reveal">
        <div v-if="showParents" class="text-center text-xs text-[#64748b] py-1 pl-8">
          父亲：{{ character.fatherOccupation }} | 母亲：{{ character.motherOccupation }}
        </div>
      </transition>
    </div>

    <!-- Attributes -->
    <transition name="reveal">
      <div v-if="showAttributes" class="w-full max-w-xs mt-2">
        <div class="text-center text-xs text-[#64748b] mb-3">天赋属性</div>
        <div class="grid grid-cols-3 gap-2.5">
          <div
            v-for="attr in getAttrEntries()"
            :key="attr.key"
            class="bg-[#1e293b] rounded-lg p-2 text-center border border-[#334155]"
          >
            <div class="text-base">{{ attr.icon }}</div>
            <div class="text-[10px] text-[#94a3b8]">{{ attr.label }}</div>
            <div class="text-sm font-bold" :class="[
              attr.tier >= 4 ? 'text-amber-300' :
              attr.tier >= 3 ? 'text-green-400' :
              attr.tier >= 2 ? 'text-blue-400' :
              attr.tier >= 1 ? 'text-orange-400' :
              'text-red-400'
            ]">{{ attr.value === attr.finalValue ? attr.rankLabel : attr.value }}</div>
          </div>
        </div>
      </div>
    </transition>

    <!-- Resources -->
    <transition name="reveal">
      <div v-if="showResources" class="text-center mt-1">
        <div class="text-xs text-[#64748b]">
          💰 初始资产：¥{{ character.resources.money.toLocaleString() }}
        </div>
        <div class="text-xs text-[#64748b] mt-1">
          预计寿命：~{{ character.maxLifespan }}岁
        </div>
      </div>
    </transition>

    <!-- Start button -->
    <transition name="reveal">
      <button
        v-if="showButton"
        class="mt-3 px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold text-lg transition-all hover:scale-105 active:scale-95"
        @click="emit('start')"
      >
        开始人生 🚀
      </button>
    </transition>
  </div>
</template>

<style scoped>
.reveal-enter-active { transition: opacity 0.5s ease, transform 0.5s ease; }
.reveal-enter-from { opacity: 0; transform: translateY(8px); }

@keyframes spin-dice {
  0% { transform: rotate(0deg) scale(1); }
  25% { transform: rotate(90deg) scale(1.05); }
  50% { transform: rotate(180deg) scale(1); }
  75% { transform: rotate(270deg) scale(1.05); }
  100% { transform: rotate(360deg) scale(1); }
}
.animate-spin-dice { animation: spin-dice 0.8s linear infinite; }

@keyframes confirm-pop {
  0% { transform: scale(1); }
  50% { transform: scale(1.03); }
  100% { transform: scale(1); }
}
.scale-confirm { animation: confirm-pop 0.3s ease-out; }
</style>
