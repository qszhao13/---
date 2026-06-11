<script setup lang="ts">
import type { LifeEventRecord } from '../types/game'
import { STAGE_ICONS } from '../types/game'

defineProps<{
  events: LifeEventRecord[]
}>()

function formatMoney(amount: number): string {
  const abs = Math.abs(amount)
  if (abs >= 100000000) return `${(amount / 100000000).toFixed(1)}亿`
  if (abs >= 10000) return `${(amount / 10000).toFixed(1)}万`
  return `${amount}`
}
</script>

<template>
  <div class="bg-[#1e293b] rounded-lg border border-[#334155] overflow-hidden">
    <div class="px-4 py-2 border-b border-[#334155] flex items-center justify-between">
      <span class="text-xs text-[#64748b] font-bold tracking-wider">事件日志</span>
      <span class="text-xs text-[#475569]">{{ events.length }} 条</span>
    </div>
    <div class="max-h-48 overflow-y-auto">
      <div
        v-for="(event, i) in [...events].reverse().slice(0, 50)"
        :key="i"
        class="px-4 py-2 text-xs border-b border-[#334155]/50 last:border-0 hover:bg-[#334155]/30 transition-colors"
      >
        <!-- Yearly income record -->
        <template v-if="event.eventId === '_yearly_income' && event.moneyChanges">
          <div class="flex items-center gap-2">
            <span class="text-[#64748b] w-8 text-right shrink-0">{{ event.age }}岁</span>
            <span>💰</span>
            <span class="text-[#94a3b8]">
              <template v-for="(mc, j) in event.moneyChanges" :key="j">
                <span :class="mc.amount >= 0 ? 'text-green-400/80' : 'text-red-400/80'">{{ mc.label }} {{ mc.amount >= 0 ? '+' : '' }}¥{{ formatMoney(mc.amount) }}</span>
                <span v-if="j < event.moneyChanges.length - 1" class="text-[#475569] mx-1">|</span>
              </template>
            </span>
          </div>
        </template>

        <!-- Retirement event -->
        <template v-else-if="event.eventId === '_retirement'">
          <div class="flex items-center gap-2">
            <span class="text-[#64748b] w-8 text-right shrink-0">{{ event.age }}岁</span>
            <span>🏖️</span>
            <span class="text-amber-300 font-bold">{{ event.title }}</span>
          </div>
          <div class="ml-12 text-[#94a3b8] mt-0.5 text-[11px] leading-relaxed">{{ event.description }}</div>
          <div v-if="event.choiceText" class="ml-12 text-amber-400/80 mt-0.5 font-medium">
            {{ event.choiceText }}
          </div>
        </template>

        <!-- Normal event -->
        <template v-else>
          <div class="flex items-center gap-2">
            <span class="text-[#64748b] w-8 text-right shrink-0">{{ event.age }}岁</span>
            <span>{{ STAGE_ICONS[event.stage] || '📌' }}</span>
            <span class="text-[#cbd5e1] truncate">{{ event.title }}</span>
          </div>
          <div v-if="event.choiceText" class="ml-12 text-[#64748b] mt-0.5">
            → {{ event.choiceText }}
          </div>
          <div v-if="event.moneyChanges && event.moneyChanges.length > 0" class="ml-12 mt-0.5">
            <span
              v-for="(mc, j) in event.moneyChanges"
              :key="j"
              :class="mc.amount >= 0 ? 'text-green-400/80' : 'text-red-400/80'"
            >
              💰 {{ mc.amount >= 0 ? '+' : '' }}¥{{ formatMoney(mc.amount) }}
            </span>
          </div>
        </template>
      </div>
      <div v-if="events.length === 0" class="px-4 py-6 text-center text-[#475569] text-xs">
        暂无事件
      </div>
    </div>
  </div>
</template>
