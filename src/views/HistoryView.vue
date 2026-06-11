<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/gameStore'
import type { GameRecord } from '../types/game'

const router = useRouter()
const store = useGameStore()

const records = ref<GameRecord[]>([])
const selectedRecord = ref<GameRecord | null>(null)

onMounted(() => {
  records.value = store.getHistory().reverse()
})

function moneyDisplay(money: number): string {
  if (money >= 100000000) return `${(money / 100000000).toFixed(1)}亿`
  if (money >= 10000) return `${(money / 10000).toFixed(1)}万`
  return `¥${money.toLocaleString()}`
}

function deathCauseLabel(cause: string): string {
  const map: Record<string, string> = {
    natural: '自然老死',
    disease: '疾病',
    accident: '意外事故',
    overwork: '过劳',
    depression: '心理问题',
    infant: '夭折',
    other: '其他',
  }
  return map[cause] || cause
}

function deleteRecord(id: string) {
  store.deleteHistory(id)
  records.value = records.value.filter(r => r.id !== id)
  if (selectedRecord.value?.id === id) selectedRecord.value = null
}
</script>

<template>
  <div class="min-h-screen pb-12">
    <div class="max-w-xl mx-auto px-4 py-6">
      <!-- Header -->
      <div class="flex items-center gap-4 mb-6">
        <button
          class="text-[#64748b] hover:text-[#94a3b8] transition-colors"
          @click="router.push('/')"
        >
          ← 返回
        </button>
        <h1 class="text-lg font-bold">📜 历史记录</h1>
      </div>

      <!-- Empty state -->
      <div v-if="records.length === 0" class="text-center py-20 text-[#475569]">
        <div class="text-4xl mb-4">📭</div>
        <div>还没有任何人生记录</div>
        <button
          class="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm transition-all"
          @click="router.push('/')"
        >
          去投胎
        </button>
      </div>

      <!-- Record list -->
      <div v-else class="space-y-3">
        <div
          v-for="(record, i) in records"
          :key="record.id"
          class="bg-[#1e293b] rounded-lg border border-[#334155] p-4 hover:border-blue-500/30 transition-colors animate-fade-in-up"
          :style="{ animationDelay: `${i * 50}ms` }"
        >
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="text-[#475569] text-xs">#{{ records.length - i }}</span>
              <span class="font-bold">
                {{ record.character.gender === 'male' ? '👨' : '👩' }}
                {{ record.character.name }}
              </span>
              <span class="text-sm text-[#94a3b8]">享年{{ record.finalAge }}岁</span>
            </div>
            <span class="text-sm text-[#94a3b8] max-w-[40%] truncate">{{ record.summary }}</span>
          </div>

          <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#94a3b8]">
            <span>📍 {{ record.character.birthCountry }}·{{ record.character.birthCity }}</span>
            <span>🎓 {{ record.character.education }}</span>
            <span>💰 {{ moneyDisplay(record.character.resources.money) }}</span>
            <span>死因：{{ deathCauseLabel(record.deathCause) }}</span>
          </div>

          <div class="flex gap-2 mt-3">
            <button
              class="text-xs px-3 py-1 bg-[#334155] hover:bg-[#475569] text-[#94a3b8] rounded transition-colors"
              @click="selectedRecord = selectedRecord?.id === record.id ? null : record"
            >
              {{ selectedRecord?.id === record.id ? '收起' : '查看详情' }}
            </button>
            <button
              class="text-xs px-3 py-1 text-red-400/60 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
              @click="deleteRecord(record.id)"
            >
              删除
            </button>
          </div>

          <!-- Detail panel -->
          <div v-if="selectedRecord?.id === record.id" class="mt-4 pt-4 border-t border-[#334155]">
            <div class="text-xs text-[#64748b] mb-2">人生大事记（{{ record.lifeEvents.length }} 件）</div>
            <div class="space-y-1 max-h-60 overflow-y-auto">
              <div
                v-for="(event, j) in record.lifeEvents"
                :key="j"
                class="text-xs flex gap-2"
              >
                <span class="text-[#475569] w-8 text-right shrink-0">{{ event.age }}岁</span>
                <span class="text-[#94a3b8]">{{ event.title }}</span>
                <span v-if="event.choiceText" class="text-[#64748b]">→ {{ event.choiceText }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
