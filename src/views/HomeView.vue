<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/gameStore'
import { useStorage } from '../composables/useStorage'

const router = useRouter()
const store = useGameStore()
const { getRecords } = useStorage()

const recordCount = ref(0)
const hasSavedGame = ref(false)
const showTitle = ref(false)

onMounted(() => {
  recordCount.value = getRecords().length
  hasSavedGame.value = store.loadSavedGame()
  setTimeout(() => { showTitle.value = true }, 100)
})

function startNewLife() {
  store.startNewGame()
  router.push('/game')
}

function continueGame() {
  router.push('/game')
}
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-4 relative">
    <transition name="fade">
      <div v-if="showTitle" class="text-center mb-12">
        <h1 class="text-5xl font-bold mb-4 tracking-wider">
          <span class="text-blue-400">「</span>
          无 尽 人 生
          <span class="text-blue-400">」</span>
          Beta版
        </h1>
        <p class="text-[#94a3b8] text-lg">一次投胎，一段人生</p>
        <p class="text-[#64748b] text-sm mt-1">从呱呱坠地到……谁知道呢？</p>
      </div>
    </transition>

    <div class="flex flex-col gap-4 items-center">
      <button
        v-if="hasSavedGame"
        class="px-10 py-4 bg-green-600 hover:bg-green-500 text-white rounded-xl font-bold text-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-green-600/20"
        @click="continueGame"
      >
        ▶ 继续人生
      </button>

      <button
        class="px-10 py-4 rounded-xl font-bold text-xl transition-all hover:scale-105 active:scale-95 animate-pulse-glow"
        :class="hasSavedGame
          ? 'bg-[#1e293b] hover:bg-[#334155] text-blue-400 border border-blue-500/30'
          : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'"
        @click="startNewLife"
      >
        🎲 投 胎
      </button>
    </div>

    <button
      v-if="recordCount > 0"
      class="mt-16 text-[#64748b] hover:text-[#94a3b8] transition-colors text-sm"
      @click="router.push('/history')"
    >
      📜 历史记录 ({{ recordCount }}次人生)
    </button>

    <div class="absolute bottom-4 text-center text-[#475569] text-xs leading-relaxed">
      <p>v0.1.0 | 模拟故事，纯属虚构，如有雷同，纯属巧合</p>
      <p>游戏数据仅保存在您的浏览器本地，不会上传至任何服务器</p>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active { transition: opacity 0.8s ease, transform 0.8s ease; }
.fade-enter-from { opacity: 0; transform: translateY(-20px); }
</style>
