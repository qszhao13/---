<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'

const props = defineProps<{
  era: number
  visible: boolean
  autoSpeed: 1 | 2 | 4
}>()

const emit = defineEmits<{
  complete: []
}>()

const eraData: Record<number, { title: string; subtitle: string; icons: string[]; description: string }> = {
  2: {
    title: '第 二 纪 元',
    subtitle: '崛 起 之 路',
    icons: ['💼', '📈', '💰', '🚀', '🏢'],
    description: '从打工人到商业巨头，你的帝国将从这里开始',
  },
  3: {
    title: '第 三 纪 元',
    subtitle: '超 越 凡 人',
    icons: ['🧬', '♾️', '🌍', '⚔️', '👑'],
    description: '突破生死界限，超越人类极限，掌控世界命运',
  },
  4: {
    title: '第 四 纪 元',
    subtitle: '星 际 征 途',
    icons: ['🚀', '🪐', '☀️', '🛸', '⭐'],
    description: '从蓝色星球到无尽星海，人类文明的疆界将不再有极限',
  },
  5: {
    title: '第 五 纪 元',
    subtitle: '银 河 霸 主',
    icons: ['⭐', '🌌', '🔭', '👽', '🌟'],
    description: '千亿恒星在你脚下闪耀，银河系的命运由你书写',
  },
}

const litCount = ref(0)
let timer: number | null = null

watch(() => props.visible, (v) => {
  if (v) {
    litCount.value = 0
    let i = 0
    timer = window.setInterval(() => {
      i++
      litCount.value = i
      const data = eraData[props.era]
      if (!data || i >= data.icons.length) {
        if (timer) clearInterval(timer)
        setTimeout(() => emit('complete'), 1500 / props.autoSpeed)
      }
    }, 400 / props.autoSpeed)
  } else {
    if (timer) { clearInterval(timer); timer = null }
    litCount.value = 0
  }
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <Transition name="era-fade">
    <div
      v-if="visible && eraData[era]"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
    >
      <div class="text-center space-y-6 px-8">
        <div class="text-3xl font-bold text-amber-300 tracking-[0.5em] era-glow">
          {{ eraData[era].title }}
        </div>
        <div class="text-lg text-[#94a3b8] tracking-[0.3em]">
          ── {{ eraData[era].subtitle }} ──
        </div>
        <div class="flex justify-center gap-4 text-3xl py-4">
          <span
            v-for="(icon, i) in eraData[era].icons"
            :key="i"
            class="transition-all duration-500"
            :class="i < litCount ? 'opacity-100 scale-110' : 'opacity-20 scale-90'"
          >{{ icon }}</span>
        </div>
        <div class="text-sm text-[#64748b] max-w-xs mx-auto leading-relaxed">
          {{ eraData[era].description }}
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.era-fade-enter-active { transition: opacity 0.8s ease; }
.era-fade-leave-active { transition: opacity 0.6s ease; }
.era-fade-enter-from,
.era-fade-leave-to { opacity: 0; }

.era-glow {
  text-shadow: 0 0 20px rgba(251, 191, 36, 0.3), 0 0 40px rgba(251, 191, 36, 0.1);
}
</style>
