<script setup lang="ts">
import { computed } from 'vue'
import type { Character } from '../types/game'
import { STAGE_ICONS, STAGE_LABELS } from '../types/game'

const props = defineProps<{
  character: Character
  autoMode: boolean
  autoSpeed: 1 | 2 | 4
}>()

const emit = defineEmits<{
  toggleAuto: []
  cycleSpeed: []
}>()

const stageLabel = computed(() => {
  const icon = STAGE_ICONS[props.character.currentStage] || ''
  const label = STAGE_LABELS[props.character.currentStage] || ''
  return `${icon} ${label}`
})

function formatMoney(amount: number): string {
  if (amount >= 1000000000000) return `${(amount / 1000000000000).toFixed(1)}万亿`
  if (amount >= 100000000) return `${(amount / 100000000).toFixed(1)}亿`
  if (amount >= 10000) return `${(amount / 10000).toFixed(1)}万`
  return `${amount}`
}

const moneyDisplay = computed(() => formatMoney(props.character.resources.money))

const assetsDisplay = computed(() => {
  const a = props.character.resources.assets
  if (a <= 0) return ''
  if (a >= 10000) return `${(a / 10000).toFixed(1)}万亿`
  return `${a.toFixed(1)}亿`
})

const companyDisplay = computed(() => {
  const c = props.character.company
  if (!c) return ''
  const val = c.valuation >= 10000 ? `${(c.valuation / 10000).toFixed(1)}万亿` :
    c.valuation >= 1 ? `${c.valuation.toFixed(1)}亿` : `${(c.valuation * 10000).toFixed(0)}万`
  return `${c.name}(${val})`
})

const isPhase2 = computed(() => props.character.era >= 2)
const isPhase3 = computed(() => props.character.era >= 3)
const isPhase4 = computed(() => props.character.era >= 4)
const isPhase5 = computed(() => props.character.era >= 5)

function formatCompact(n: number): string {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}千`
  return `${Math.round(n * 10) / 10}`
}

function formatEnergy(tw: number): string {
  if (tw >= 1000000) return `${(tw / 1000000).toFixed(1)}百万TW`
  if (tw >= 1000) return `${(tw / 1000).toFixed(1)}千TW`
  return `${Math.round(tw)}TW`
}
</script>

<template>
  <div class="sticky top-0 z-50 bg-[#0f172a]/95 backdrop-blur border-b border-[#334155] px-4 py-3">
    <div class="max-w-xl mx-auto">
      <div class="flex items-center justify-between text-sm">
        <div class="flex items-center gap-3">
          <span class="font-bold text-base">{{ character.gender === 'male' ? '👨' : '👩' }} {{ character.name }}</span>
          <span class="text-[#94a3b8]">📍 {{ character.birthCity }}</span>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-lg font-bold text-blue-400">
            ⏳ {{ character.age }}岁
            <span v-if="character.isImmortal" class="text-amber-300">♾️</span>
          </span>
          <button
            class="px-2.5 py-1 rounded text-xs font-bold transition-all active:scale-95 select-none"
            :class="autoMode
              ? 'bg-blue-600/80 text-blue-100 hover:bg-blue-500/80'
              : 'bg-[#334155] text-[#94a3b8] hover:bg-[#475569]'"
            @click="emit('toggleAuto')"
          >
            {{ autoMode ? '🤖 自动' : '✋ 手动' }}
          </button>
          <button
            v-if="autoMode"
            class="px-2 py-1 rounded text-xs font-bold transition-all active:scale-95 select-none"
            :class="{
              'bg-[#334155] text-[#94a3b8] hover:bg-[#475569]': autoSpeed === 1,
              'bg-blue-600/80 text-blue-100 hover:bg-blue-500/80': autoSpeed === 2,
              'bg-amber-600/80 text-amber-100 hover:bg-amber-500/80': autoSpeed === 4,
            }"
            @click="emit('cycleSpeed')"
          >
            {{ autoSpeed }}x
          </button>
        </div>
      </div>
      <div class="flex items-center gap-3 mt-1 text-xs text-[#94a3b8] flex-wrap">
        <template v-if="isPhase5">
          <span>⭐ {{ formatCompact(character.resources.starSystems) }}恒星系</span>
          <span>🛸 {{ formatCompact(character.resources.fleetSize) }}万舰</span>
          <span v-if="character.resources.alienAlliances > 0">👽 {{ character.resources.alienAlliances }}盟友</span>
          <span>📊 K{{ character.civilizationType }}文明</span>
          <span>{{ stageLabel }}</span>
        </template>
        <template v-else-if="isPhase4">
          <span v-if="character.resources.spaceEnergy > 0">⚡ {{ formatEnergy(character.resources.spaceEnergy) }}</span>
          <span v-if="character.resources.minerals > 0">⛏️ {{ formatCompact(character.resources.minerals) }}万吨</span>
          <span v-if="character.resources.colonies > 0">🪐 {{ character.resources.colonies }}殖民地</span>
          <span v-if="character.resources.fleetSize > 0">🛸 {{ formatCompact(character.resources.fleetSize) }}万舰</span>
          <span>{{ stageLabel }}</span>
        </template>
        <template v-else>
          <span v-if="isPhase2 && assetsDisplay">💰 ¥{{ assetsDisplay }}</span>
          <span v-else>💰 ¥{{ moneyDisplay }}</span>
          <span>🎓 {{ character.education }}</span>
          <span v-if="character.occupation !== '无'">💼 {{ character.occupation }}</span>
          <span v-if="character.pension > 0 && !isPhase2">🏖️ 退休金¥{{ formatMoney(character.pension) }}/年</span>
          <span v-else-if="character.salary > 0 && !isPhase2">💰 月薪¥{{ formatMoney(Math.round(character.salary / 12)) }}</span>
          <span>{{ stageLabel }}</span>
          <span v-if="character.spouse">💑 {{ character.spouse }}</span>
          <span v-if="companyDisplay">🏢 {{ companyDisplay }}</span>
          <template v-if="isPhase2">
            <span v-if="character.resources.influence > 0">📢 {{ Math.round(character.resources.influence) }}</span>
            <span v-if="character.resources.techPoints > 0">🧬 {{ Math.round(character.resources.techPoints) }}</span>
          </template>
          <span v-if="isPhase3 && character.resources.militaryPower > 0">⚔️ {{ Math.round(character.resources.militaryPower) }}</span>
        </template>
      </div>
    </div>
  </div>
</template>
