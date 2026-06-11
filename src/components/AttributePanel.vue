<script setup lang="ts">
import { computed } from 'vue'
import type { Attributes } from '../types/game'
import { ATTRIBUTE_ICONS, ATTRIBUTE_LABELS, getAttributeRank } from '../types/game'

const props = defineProps<{
  attributes: Attributes
  changes?: Record<string, number>
}>()

const tierColors = [
  'text-red-400',
  'text-orange-400',
  'text-blue-400',
  'text-green-400',
  'text-amber-300',
]

const tierBarColors = [
  'bg-red-500',
  'bg-orange-500',
  'bg-blue-500',
  'bg-green-500',
  'bg-amber-400',
]

const attrList = computed(() => {
  const keys: (keyof Attributes)[] = ['intelligence', 'constitution', 'charisma', 'luck', 'mentality', 'ambition']
  return keys.map(key => {
    const value = props.attributes[key]
    const change = props.changes?.[key] || 0
    const rank = getAttributeRank(key, value)
    const prevRank = change !== 0 ? getAttributeRank(key, value - change) : rank
    const tierChanged = change !== 0 && rank.tier !== prevRank.tier
    return {
      key,
      icon: ATTRIBUTE_ICONS[key],
      label: ATTRIBUTE_LABELS[key],
      value,
      change,
      rankLabel: rank.label,
      tier: rank.tier,
      tierChanged,
    }
  })
})
</script>

<template>
  <div class="bg-[#1e293b] rounded-lg p-4 border border-[#334155]">
    <div class="text-xs text-[#64748b] mb-3 font-bold tracking-wider">属性</div>
    <div class="space-y-2.5">
      <div v-for="attr in attrList" :key="attr.key" class="flex items-center gap-2 text-sm">
        <span class="w-5 text-center shrink-0">{{ attr.icon }}</span>
        <span class="w-8 text-[#94a3b8] text-xs shrink-0">{{ attr.label }}</span>
        <span
          class="w-16 text-xs font-bold shrink-0 text-center transition-colors duration-500"
          :class="[tierColors[attr.tier], attr.tierChanged ? 'animate-rank-flash' : '']"
        >
          {{ attr.rankLabel }}
        </span>
        <div class="flex-1 h-2 bg-[#0f172a] rounded-full overflow-hidden">
          <div
            class="h-full rounded-full transition-all duration-700 ease-out"
            :class="tierBarColors[attr.tier]"
            :style="{ width: `${attr.value}%` }"
          />
        </div>
        <span
          v-if="attr.change !== 0"
          class="text-xs font-bold min-w-[2rem] text-right"
          :class="attr.change > 0 ? 'text-green-400' : 'text-red-400'"
        >
          {{ attr.change > 0 ? '+' : '' }}{{ attr.change }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes rank-flash {
  0%, 100% { opacity: 1; }
  25% { opacity: 0.3; }
  50% { opacity: 1; }
  75% { opacity: 0.3; }
}
.animate-rank-flash {
  animation: rank-flash 0.8s ease-out;
}
</style>
