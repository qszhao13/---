<script setup lang="ts">
import { computed } from 'vue'
import type { Resources } from '../types/game'

const props = defineProps<{
  resources: Resources
  hasCompany?: boolean
  changes?: Record<string, number>
}>()

const resourceList = computed(() => {
  const items = [
    { key: 'assets', icon: '💰', label: '资产', value: props.resources.assets, suffix: '亿', max: null },
    { key: 'equity', icon: '📈', label: '股权', value: props.resources.equity, suffix: '%', max: 100 },
    { key: 'influence', icon: '📢', label: '影响力', value: props.resources.influence, suffix: '', max: 100 },
    { key: 'techPoints', icon: '🧬', label: '科技', value: props.resources.techPoints, suffix: '', max: 100 },
    { key: 'militaryPower', icon: '⚔️', label: '军事', value: props.resources.militaryPower, suffix: '', max: 100 },
  ]
  return items.filter(item => {
    if (item.key === 'equity' && !props.hasCompany) return false
    return item.value > 0 || (props.changes && props.changes[item.key])
  })
})

const hasPhase2Resources = computed(() => resourceList.value.length > 0)

function formatValue(item: { value: number; suffix: string; max: number | null }): string {
  if (item.suffix === '亿') {
    if (item.value >= 10000) return `${(item.value / 10000).toFixed(1)}万亿`
    if (item.value >= 1) return `${item.value.toFixed(1)}亿`
    return `${(item.value * 10000).toFixed(0)}万`
  }
  return `${Math.round(item.value)}${item.suffix}`
}

function barWidth(item: { value: number; max: number | null }): string {
  if (!item.max) return `${Math.min(100, Math.log10(Math.max(1, item.value)) * 25)}%`
  return `${Math.min(100, (item.value / item.max) * 100)}%`
}
</script>

<template>
  <div v-if="hasPhase2Resources" class="bg-[#1e293b] rounded-lg p-4 border border-[#334155]">
    <div class="text-xs text-[#64748b] mb-3 font-bold tracking-wider">资源</div>
    <div class="space-y-2.5">
      <div v-for="item in resourceList" :key="item.key" class="flex items-center gap-2 text-sm">
        <span class="w-5 text-center shrink-0">{{ item.icon }}</span>
        <span class="w-8 text-[#94a3b8] text-xs shrink-0">{{ item.label }}</span>
        <span class="w-16 text-xs font-bold shrink-0 text-center text-blue-300">
          {{ formatValue(item) }}
        </span>
        <div class="flex-1 h-2 bg-[#0f172a] rounded-full overflow-hidden">
          <div
            class="h-full rounded-full transition-all duration-700 ease-out bg-blue-500"
            :style="{ width: barWidth(item) }"
          />
        </div>
        <span
          v-if="changes && changes[item.key]"
          class="text-xs font-bold min-w-[2rem] text-right"
          :class="changes[item.key] > 0 ? 'text-green-400' : 'text-red-400'"
        >
          {{ changes[item.key] > 0 ? '+' : '' }}{{ changes[item.key] }}
        </span>
      </div>
    </div>
  </div>
</template>
