<script setup lang="ts">
import { computed } from 'vue'
import type { Character } from '../types/game'

const props = defineProps<{
  character: Character
}>()

function formatEnergy(tw: number): string {
  if (tw >= 1000000) return `${(tw / 1000000).toFixed(1)}百万TW`
  if (tw >= 1000) return `${(tw / 1000).toFixed(1)}千TW`
  return `${Math.round(tw)}TW`
}

function formatNumber(n: number): string {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}千`
  return `${Math.round(n * 10) / 10}`
}

const dysonStageLabel = computed(() => {
  if (!props.character.dysonSphere) return ''
  const map = { planning: '规划中', swarm: '戴森云', ring: '戴森环', sphere: '戴森球', complete: '已完成' }
  return map[props.character.dysonSphere.stage]
})

const dysonProgress = computed(() => {
  return props.character.dysonSphere?.progress ?? 0
})

const civTypeLabel = computed(() => {
  const t = props.character.civilizationType
  if (t >= 3) return 'KIII型'
  if (t >= 2) return 'KII型'
  if (t >= 1) return 'KI型'
  return 'K0型'
})

const hasSpace = computed(() => {
  return props.character.spaceBases.length > 0 || props.character.era >= 4
})

const hasShips = computed(() => {
  return props.character.starShips.length > 0
})
</script>

<template>
  <div v-if="hasSpace" class="rounded-lg border border-[#334155] bg-[#1e293b] p-4 mb-4">
    <h3 class="text-sm font-bold text-[#e2e8f0] mb-3 border-b border-[#334155] pb-2">
      🚀 太空资产 · {{ civTypeLabel }}
    </h3>

    <div class="grid grid-cols-3 gap-2 text-xs">
      <div v-if="character.resources.colonies > 0" class="text-center p-2 bg-[#0f172a] rounded">
        <div class="text-[#64748b]">🪐 殖民地</div>
        <div class="text-[#e2e8f0] font-bold">{{ character.resources.colonies }}</div>
      </div>
      <div v-if="character.resources.population > 0" class="text-center p-2 bg-[#0f172a] rounded">
        <div class="text-[#64748b]">👥 人口</div>
        <div class="text-[#e2e8f0] font-bold">{{ formatNumber(character.resources.population) }}亿</div>
      </div>
      <div v-if="character.resources.spaceEnergy > 0" class="text-center p-2 bg-[#0f172a] rounded">
        <div class="text-[#64748b]">⚡ 能源</div>
        <div class="text-[#e2e8f0] font-bold">{{ formatEnergy(character.resources.spaceEnergy) }}</div>
      </div>
      <div v-if="character.resources.minerals > 0" class="text-center p-2 bg-[#0f172a] rounded">
        <div class="text-[#64748b]">⛏️ 矿产</div>
        <div class="text-[#e2e8f0] font-bold">{{ formatNumber(character.resources.minerals) }}万吨</div>
      </div>
      <div v-if="character.resources.fleetSize > 0" class="text-center p-2 bg-[#0f172a] rounded">
        <div class="text-[#64748b]">🛸 舰队</div>
        <div class="text-[#e2e8f0] font-bold">{{ formatNumber(character.resources.fleetSize) }}万艘</div>
      </div>
      <div v-if="character.resources.starSystems > 0" class="text-center p-2 bg-[#0f172a] rounded">
        <div class="text-[#64748b]">⭐ 恒星系</div>
        <div class="text-[#e2e8f0] font-bold">{{ formatNumber(character.resources.starSystems) }}</div>
      </div>
    </div>

    <div v-if="character.dysonSphere" class="mt-3 pt-3 border-t border-[#334155]">
      <div class="flex items-center justify-between text-xs mb-1">
        <span class="text-[#94a3b8]">☀️ {{ dysonStageLabel }}</span>
        <span class="text-amber-400 font-bold">{{ Math.round(dysonProgress) }}%</span>
      </div>
      <div class="w-full h-2 bg-[#0f172a] rounded-full overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-500"
          :class="dysonProgress >= 100 ? 'bg-amber-400' : 'bg-amber-600'"
          :style="{ width: `${dysonProgress}%` }"
        />
      </div>
      <div v-if="character.dysonSphere.energyOutput > 0" class="text-xs text-[#64748b] mt-1">
        产出: {{ formatEnergy(character.dysonSphere.energyOutput) }}
      </div>
    </div>

    <div v-if="hasShips" class="mt-3 pt-3 border-t border-[#334155]">
      <div class="text-xs text-[#94a3b8] mb-1">🚀 星际飞船</div>
      <div v-for="ship in character.starShips" :key="ship.id" class="text-xs flex items-center gap-2 py-0.5">
        <span class="text-[#e2e8f0]">{{ ship.name }}</span>
        <span
          class="px-1.5 py-0.5 rounded text-[10px]"
          :class="{
            'bg-blue-500/20 text-blue-300': ship.status === 'traveling',
            'bg-green-500/20 text-green-300': ship.status === 'arrived',
            'bg-yellow-500/20 text-yellow-300': ship.status === 'building',
            'bg-red-500/20 text-red-300': ship.status === 'lost',
          }"
        >
          {{ ship.status === 'traveling' ? '航行中' : ship.status === 'arrived' ? '已到达' : ship.status === 'building' ? '建造中' : '失联' }}
        </span>
        <span class="text-[#475569]">→ {{ ship.destination }}</span>
      </div>
    </div>
  </div>
</template>
