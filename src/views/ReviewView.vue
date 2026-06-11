<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/gameStore'
import { ATTRIBUTE_ICONS, ATTRIBUTE_LABELS, STAGE_LABELS } from '../types/game'
import LifeReview from '../components/LifeReview.vue'

const router = useRouter()
const store = useGameStore()

const record = computed(() => store.lastRecord)

const attrEntries = computed(() => {
  if (!record.value) return []
  const attrs = record.value.character.attributes
  const keys = ['intelligence', 'constitution', 'charisma', 'luck', 'mentality', 'ambition'] as const
  return keys.map(k => ({
    icon: ATTRIBUTE_ICONS[k],
    label: ATTRIBUTE_LABELS[k],
    value: attrs[k],
  }))
})

function formatMoney(amount: number): string {
  if (amount >= 1000000000000) return `${(amount / 1000000000000).toFixed(1)}万亿`
  if (amount >= 100000000) return `${(amount / 100000000).toFixed(1)}亿`
  if (amount >= 10000) return `${(amount / 10000).toFixed(1)}万`
  return amount.toLocaleString()
}

const moneyDisplay = computed(() => {
  if (!record.value) return '0'
  return formatMoney(record.value.character.resources.money)
})

const assetsDisplay = computed(() => {
  if (!record.value) return ''
  const a = record.value.character.resources.assets
  if (a <= 0) return ''
  if (a >= 10000) return `${(a / 10000).toFixed(1)}万亿`
  return `${a.toFixed(1)}亿`
})

const char = computed(() => record.value?.character)

const eraLabel = computed(() => {
  if (!char.value) return ''
  if (char.value.era >= 5) return '第五纪元 · 银河霸主'
  if (char.value.era >= 4) return '第四纪元 · 星际征途'
  if (char.value.era >= 3) return '第三纪元 · 超越凡人'
  if (char.value.era >= 2) return '第二纪元 · 崛起之路'
  return '第一纪元 · 凡人一生'
})

function formatCompact(n: number): string {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}千`
  return `${Math.round(n)}`
}

function formatEnergy(tw: number): string {
  if (tw >= 1000000) return `${(tw / 1000000).toFixed(1)}百万TW`
  if (tw >= 1000) return `${(tw / 1000).toFixed(1)}千TW`
  return `${Math.round(tw)}TW`
}

const civLabel = computed(() => {
  if (!char.value) return ''
  const t = char.value.civilizationType
  if (t >= 3) return 'III型 (银河文明)'
  if (t >= 2) return 'II型 (恒星文明)'
  if (t >= 1) return 'I型 (行星文明)'
  return ''
})

const highestStage = computed(() => {
  if (!char.value) return ''
  return STAGE_LABELS[char.value.currentStage] || ''
})

function playAgain() {
  store.startNewGame()
  router.push('/game')
}

function goHome() {
  router.push('/')
}

if (!record.value) {
  router.push('/')
}
</script>

<template>
  <div v-if="record" class="min-h-screen pb-12">
    <div class="max-w-xl mx-auto px-4 py-8">
      <!-- Header -->
      <div class="text-center mb-8 animate-fade-in-up">
        <div class="text-5xl mb-4">{{ char?.isImmortal ? '♾️' : '🕯️' }}</div>
        <h1 class="text-2xl font-bold text-[#e2e8f0] mb-2">
          「{{ record.character.name }}的一生」
        </h1>
        <div class="text-[#94a3b8]">
          {{ char?.isImmortal ? '存活' : '享年' }} {{ record.finalAge }} 岁
        </div>
        <div class="text-sm text-[#64748b] mt-1">
          {{ record.deathDescription }}
        </div>
        <div class="text-xs text-amber-300/70 mt-2">{{ eraLabel }}</div>
      </div>

      <!-- Life timeline -->
      <div class="bg-[#1e293b] rounded-lg border border-[#334155] p-4 mb-6">
        <div class="text-xs text-[#64748b] font-bold tracking-wider mb-4">人生轨迹</div>
        <LifeReview
          :events="record.lifeEvents"
          :death-age="record.finalAge"
          :death-description="record.deathDescription"
        />
      </div>

      <!-- Final attributes -->
      <div class="bg-[#1e293b] rounded-lg border border-[#334155] p-4 mb-6">
        <div class="text-xs text-[#64748b] font-bold tracking-wider mb-3">最终属性</div>
        <div class="grid grid-cols-3 gap-3">
          <div
            v-for="attr in attrEntries"
            :key="attr.label"
            class="text-center"
          >
            <span class="text-lg">{{ attr.icon }}</span>
            <span class="text-sm ml-1" :class="[
              attr.value >= 70 ? 'text-green-400' :
              attr.value >= 40 ? 'text-blue-400' :
              'text-red-400'
            ]">{{ attr.value }}</span>
          </div>
        </div>
      </div>

      <!-- Summary stats -->
      <div class="bg-[#1e293b] rounded-lg border border-[#334155] p-4 mb-6">
        <div class="text-xs text-[#64748b] font-bold tracking-wider mb-3">人生总结</div>
        <div class="space-y-2 text-sm">
          <div class="flex justify-between">
            <span class="text-[#94a3b8]">💰 最终资产</span>
            <span class="text-[#e2e8f0]">
              <template v-if="assetsDisplay">¥{{ assetsDisplay }}</template>
              <template v-else>¥{{ moneyDisplay }}</template>
            </span>
          </div>
          <div class="flex justify-between">
            <span class="text-[#94a3b8]">🎓 最高学历</span>
            <span class="text-[#e2e8f0]">{{ record.character.education }}</span>
          </div>
          <div v-if="record.character.occupation !== '无'" class="flex justify-between">
            <span class="text-[#94a3b8]">💼 最终职业</span>
            <span class="text-[#e2e8f0]">{{ record.character.occupation }}</span>
          </div>
          <div v-if="record.character.spouse" class="flex justify-between">
            <span class="text-[#94a3b8]">💑 配偶</span>
            <span class="text-[#e2e8f0]">{{ record.character.spouse }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-[#94a3b8]">🏷️ 最高阶段</span>
            <span class="text-[#e2e8f0]">{{ highestStage }}</span>
          </div>

          <!-- Phase 2 specific info -->
          <template v-if="char && char.era >= 2">
            <div v-if="char.company" class="flex justify-between">
              <span class="text-[#94a3b8]">🏢 企业</span>
              <span class="text-[#e2e8f0]">{{ char.company.name }}</span>
            </div>
            <div v-if="char.resources.influence > 0" class="flex justify-between">
              <span class="text-[#94a3b8]">📢 影响力</span>
              <span class="text-[#e2e8f0]">{{ Math.round(char.resources.influence) }}/100</span>
            </div>
            <div v-if="char.resources.techPoints > 0" class="flex justify-between">
              <span class="text-[#94a3b8]">🧬 科技水平</span>
              <span class="text-[#e2e8f0]">{{ Math.round(char.resources.techPoints) }}/100</span>
            </div>
            <div v-if="char.resources.militaryPower > 0" class="flex justify-between">
              <span class="text-[#94a3b8]">⚔️ 军事力量</span>
              <span class="text-[#e2e8f0]">{{ Math.round(char.resources.militaryPower) }}/100</span>
            </div>
          </template>
          <!-- Phase 3 space achievements -->
          <template v-if="char && char.era >= 4">
            <div v-if="char.resources.colonies > 0" class="flex justify-between">
              <span class="text-[#94a3b8]">🪐 殖民地</span>
              <span class="text-[#e2e8f0]">{{ char.resources.colonies }}</span>
            </div>
            <div v-if="char.resources.starSystems > 0" class="flex justify-between">
              <span class="text-[#94a3b8]">⭐ 恒星系</span>
              <span class="text-[#e2e8f0]">{{ formatCompact(char.resources.starSystems) }}</span>
            </div>
            <div v-if="char.resources.fleetSize > 0" class="flex justify-between">
              <span class="text-[#94a3b8]">🛸 舰队规模</span>
              <span class="text-[#e2e8f0]">{{ formatCompact(char.resources.fleetSize) }}万舰</span>
            </div>
            <div v-if="char.resources.spaceEnergy > 0" class="flex justify-between">
              <span class="text-[#94a3b8]">⚡ 能源产出</span>
              <span class="text-[#e2e8f0]">{{ formatEnergy(char.resources.spaceEnergy) }}</span>
            </div>
            <div v-if="char.resources.alienAlliances > 0" class="flex justify-between">
              <span class="text-[#94a3b8]">👽 外星盟友</span>
              <span class="text-[#e2e8f0]">{{ char.resources.alienAlliances }}</span>
            </div>
            <div v-if="char.dysonSphere" class="flex justify-between">
              <span class="text-[#94a3b8]">☀️ 戴森球</span>
              <span class="text-amber-300">{{ char.dysonSphere.stage === 'complete' ? '已完成' : `建造中 ${char.dysonSphere.progress}%` }}</span>
            </div>
            <div v-if="civLabel" class="flex justify-between">
              <span class="text-[#94a3b8]">📊 文明等级</span>
              <span class="text-amber-300">{{ civLabel }}</span>
            </div>
            <div v-if="char.galacticTitle" class="flex justify-between">
              <span class="text-[#94a3b8]">👑 银河头衔</span>
              <span class="text-amber-300">{{ char.galacticTitle }}</span>
            </div>
          </template>

          <div v-if="char?.isImmortal" class="flex justify-between">
            <span class="text-[#94a3b8]">♾️ 永生方式</span>
            <span class="text-amber-300">{{ char.immortalityMethod || '未知' }}</span>
          </div>

          <div class="border-t border-[#334155] pt-3 mt-2">
            <div class="text-[#94a3b8] text-sm mb-2">📖 人生总结</div>
            <p class="text-[#e2e8f0] leading-relaxed">{{ record.summary }}</p>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex gap-4 justify-center">
        <button
          class="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold transition-all hover:scale-105 active:scale-95"
          @click="playAgain"
        >
          🔄 再来一次
        </button>
        <button
          class="px-6 py-3 bg-[#1e293b] hover:bg-[#334155] text-[#94a3b8] rounded-lg border border-[#334155] transition-all hover:scale-105 active:scale-95"
          @click="goHome"
        >
          📜 返回首页
        </button>
      </div>
    </div>
  </div>
</template>
