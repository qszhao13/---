<script setup lang="ts">
import type { LifeEventRecord } from '../types/game'
import { STAGE_ICONS } from '../types/game'

defineProps<{
  events: LifeEventRecord[]
  deathAge: number
  deathDescription: string
}>()

function isKeyEvent(event: LifeEventRecord): boolean {
  return !!event.choiceText || event.effects.specialFlag !== undefined
}
</script>

<template>
  <div class="space-y-0">
    <div
      v-for="(event, i) in events"
      :key="i"
      class="flex gap-3 animate-fade-in-up"
      :style="{ animationDelay: `${i * 50}ms` }"
    >
      <div class="flex flex-col items-center">
        <div
          class="w-3 h-3 rounded-full border-2 shrink-0 mt-1.5"
          :class="[
            i === events.length - 1
              ? 'border-red-500 bg-red-500'
              : isKeyEvent(event)
                ? 'border-blue-400 bg-blue-400'
                : 'border-[#475569] bg-[#1e293b]'
          ]"
        />
        <div v-if="i < events.length - 1" class="w-px flex-1 bg-[#334155] min-h-[24px]" />
      </div>

      <div class="pb-4 text-sm">
        <div class="flex items-center gap-2">
          <span class="text-[#64748b] text-xs w-8 text-right">{{ event.age }}岁</span>
          <span>{{ STAGE_ICONS[event.stage] || '📌' }}</span>
          <span class="text-[#e2e8f0]">{{ event.title }}</span>
        </div>
        <div v-if="event.choiceText" class="ml-12 text-xs text-[#94a3b8] mt-0.5">
          → {{ event.choiceText }}
        </div>
      </div>
    </div>

    <div class="flex gap-3">
      <div class="flex flex-col items-center">
        <div class="w-3 h-3 rounded-full border-2 border-red-500 bg-red-900 shrink-0 mt-1.5" />
      </div>
      <div class="pb-4 text-sm">
        <div class="flex items-center gap-2">
          <span class="text-red-400 text-xs w-8 text-right">{{ deathAge }}岁</span>
          <span>✕</span>
          <span class="text-red-300">{{ deathDescription }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
