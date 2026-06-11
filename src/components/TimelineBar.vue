<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  age: number
  maxAge?: number
  isImmortal?: boolean
}>()

const effectiveMax = computed(() => {
  if (props.isImmortal) return Math.max(props.age + 50, 200)
  return props.maxAge || 80
})

const progress = computed(() => {
  if (props.isImmortal) return Math.min(95, (props.age / effectiveMax.value) * 100)
  return Math.min(100, (props.age / effectiveMax.value) * 100)
})

const visibleMilestones = computed(() => {
  const max = effectiveMax.value
  let ms: number[]
  if (props.age > 500) {
    ms = [0, 18, 80, 200, 500]
    const step = Math.ceil((props.age - 500) / 3 / 100) * 100
    for (let a = 500 + step; a <= props.age + step; a += step) ms.push(a)
  } else if (props.isImmortal || max > 120) {
    ms = [0, 18, 30, 60, 100, 150, 200]
    if (props.age > 200) {
      ms = ms.filter(m => m <= 200)
      const step = Math.ceil((props.age - 200) / 3 / 50) * 50
      for (let a = 250; a <= props.age + step; a += step) ms.push(a)
    }
  } else {
    ms = [0, 6, 12, 18, 22, 30, 40, 50, 60, 70, 80]
  }
  return ms.filter(m => m <= max + 10).map(m => ({
    age: m,
    position: Math.min(100, (m / max) * 100),
    passed: props.age >= m,
  }))
})
</script>

<template>
  <div class="bg-[#0f172a] border-t border-[#334155] px-4 py-3">
    <div class="max-w-xl mx-auto">
      <div class="relative h-2 bg-[#1e293b] rounded-full overflow-hidden">
        <div
          class="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-700"
          :style="{ width: `${progress}%` }"
        />
      </div>
      <div class="relative mt-1.5 h-4">
        <div
          v-for="ms in visibleMilestones"
          :key="ms.age"
          class="absolute text-[10px] -translate-x-1/2 transition-colors"
          :style="{ left: `${ms.position}%` }"
          :class="ms.passed ? 'text-blue-400' : 'text-[#475569]'"
        >
          {{ ms.age }}
        </div>
        <div
          v-if="isImmortal"
          class="absolute text-[10px] text-amber-300 right-0"
        >→ ∞</div>
      </div>
    </div>
  </div>
</template>
