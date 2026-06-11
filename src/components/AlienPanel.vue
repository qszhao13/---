<script setup lang="ts">
import type { Character } from '../types/game'

defineProps<{
  character: Character
}>()

function attitudeInfo(attitude: string) {
  const map: Record<string, { icon: string, label: string, color: string }> = {
    friendly: { icon: '🟢', label: '友好', color: 'text-green-400' },
    neutral: { icon: '🟡', label: '中立', color: 'text-yellow-400' },
    hostile: { icon: '🔴', label: '敌对', color: 'text-red-400' },
    unknown: { icon: '⚪', label: '未知', color: 'text-gray-400' },
  }
  return map[attitude] || map.unknown
}

function techLevelLabel(level: number): string {
  if (level >= 5) return '远超'
  if (level >= 2) return '领先'
  if (level >= 0.8) return '相当'
  if (level >= 0.3) return '落后'
  return '原始'
}

function stars(territory: number): string {
  if (territory >= 10000) return '★★★★★'
  if (territory >= 1000) return '★★★★'
  if (territory >= 100) return '★★★'
  if (territory >= 10) return '★★'
  return '★'
}
</script>

<template>
  <div v-if="character.knownAliens && character.knownAliens.length > 0" class="rounded-lg border border-[#334155] bg-[#1e293b] p-4 mb-4">
    <h3 class="text-sm font-bold text-[#e2e8f0] mb-3 border-b border-[#334155] pb-2">
      👽 已知文明 ({{ character.knownAliens.length }})
    </h3>
    <div class="space-y-2">
      <div
        v-for="alien in character.knownAliens"
        :key="alien.id"
        class="flex items-center justify-between text-xs bg-[#0f172a] rounded p-2"
      >
        <div class="flex items-center gap-2">
          <span class="font-bold text-[#e2e8f0]">{{ alien.name }}</span>
          <span :class="attitudeInfo(alien.attitude).color">
            {{ attitudeInfo(alien.attitude).icon }} {{ attitudeInfo(alien.attitude).label }}
          </span>
        </div>
        <div class="flex items-center gap-2 text-[#64748b]">
          <span>科技{{ techLevelLabel(alien.techLevel) }}</span>
          <span class="text-amber-400">{{ stars(alien.territory) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
