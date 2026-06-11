<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import type { GameEvent, Choice, Character } from '../types/game'
import { useEventSystem } from '../composables/useEventSystem'

const props = defineProps<{
  event: GameEvent
  character: Character
  isAutoResolve: boolean
  autoChoiceId?: string
  autoMode: boolean
  autoSpeed: 1 | 2 | 4
}>()

const emit = defineEmits<{
  choose: [choiceId: string]
  skip: []
}>()

const { getFilteredChoices } = useEventSystem()

const displayedText = ref('')
const isTyping = ref(true)
const selectedChoiceId = ref<string | null>(null)
const showChoices = ref(false)
const countdown = ref(0)
const showCountdown = ref(false)
let typeTimer: number | null = null
let countdownTimer: number | null = null

const availableChoices = computed(() => {
  return getFilteredChoices(props.event, props.character)
})

const shouldAutoAdvance = computed(() => {
  if (!props.autoMode) return false
  return true
})

watch(() => props.event.id, () => {
  resetState()
  startTyping()
}, { immediate: true })

watch(() => props.autoMode, (newVal) => {
  if (!showChoices.value) return
  if (newVal) {
    if (!selectedChoiceId.value || props.isAutoResolve) {
      if (!props.isAutoResolve && props.autoChoiceId) {
        selectedChoiceId.value = props.autoChoiceId
      }
      startCountdown()
    }
  } else {
    cancelCountdown()
    if (!props.isAutoResolve && selectedChoiceId.value === props.autoChoiceId) {
      selectedChoiceId.value = null
    }
  }
})

watch(() => props.autoSpeed, () => {
  if (isTyping.value) {
    if (typeTimer) clearInterval(typeTimer)
    const text = props.event.description
    let i = displayedText.value.length
    typeTimer = window.setInterval(() => {
      if (i < text.length) {
        displayedText.value += text[i]
        i++
      } else {
        if (typeTimer) clearInterval(typeTimer)
        isTyping.value = false
        nextTick(() => onTypingComplete())
      }
    }, 50 / props.autoSpeed)
  }
  if (showCountdown.value && countdown.value > 0) {
    const remaining = countdown.value
    cancelCountdown()
    countdown.value = remaining
    showCountdown.value = true
    countdownTimer = window.setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        cancelCountdown()
        if (props.isAutoResolve) {
          emit('skip')
        } else if (props.autoChoiceId) {
          emit('choose', props.autoChoiceId)
        }
      }
    }, 1000 / props.autoSpeed)
  }
})

function resetState() {
  selectedChoiceId.value = null
  showChoices.value = false
  isTyping.value = true
  displayedText.value = ''
  cancelCountdown()
}

function startTyping() {
  if (typeTimer) clearInterval(typeTimer)
  const text = props.event.description
  let i = 0
  displayedText.value = ''
  isTyping.value = true

  typeTimer = window.setInterval(() => {
    if (i < text.length) {
      displayedText.value += text[i]
      i++
    } else {
      if (typeTimer) clearInterval(typeTimer)
      isTyping.value = false
      nextTick(() => onTypingComplete())
    }
  }, 50 / props.autoSpeed)
}

function skipTyping() {
  if (typeTimer) clearInterval(typeTimer)
  displayedText.value = props.event.description
  isTyping.value = false
  nextTick(() => onTypingComplete())
}

function onTypingComplete() {
  showChoices.value = true

  if (props.isAutoResolve && props.autoChoiceId) {
    selectedChoiceId.value = props.autoChoiceId
  }

  if (shouldAutoAdvance.value) {
    if (!props.isAutoResolve && props.autoChoiceId) {
      selectedChoiceId.value = props.autoChoiceId
    }
    startCountdown()
  }
}

function startCountdown() {
  cancelCountdown()
  countdown.value = 3
  showCountdown.value = true

  countdownTimer = window.setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      cancelCountdown()
      if (props.isAutoResolve) {
        emit('skip')
      } else if (props.autoChoiceId) {
        emit('choose', props.autoChoiceId)
      }
    }
  }, 1000 / props.autoSpeed)
}

function cancelCountdown() {
  if (countdownTimer) {
    clearInterval(countdownTimer)
    countdownTimer = null
  }
  showCountdown.value = false
  countdown.value = 0
}

function selectChoice(choice: Choice) {
  if (props.isAutoResolve || selectedChoiceId.value) return
  cancelCountdown()
  selectedChoiceId.value = choice.id
  setTimeout(() => {
    emit('choose', choice.id)
  }, 500 / props.autoSpeed)
}

const eventTypeStyles = computed(() => {
  switch (props.event.type) {
    case 'positive': return 'border-green-500/30 bg-green-500/5'
    case 'negative': return 'border-red-500/30 bg-red-500/5'
    case 'critical': return 'border-purple-500/30 bg-purple-500/5'
    default: return 'border-[#334155] bg-[#1e293b]'
  }
})

const eventTypeIcon = computed(() => {
  switch (props.event.type) {
    case 'positive': return '🟢'
    case 'negative': return '🔴'
    case 'critical': return '⚡'
    default: return '🔵'
  }
})
</script>

<template>
  <div
    class="rounded-lg border p-4 mb-4 animate-fade-in-up"
    :class="eventTypeStyles"
  >
    <div class="flex items-center gap-2 mb-3">
      <span class="text-xs text-[#94a3b8]">{{ character.age }}岁</span>
      <span>{{ eventTypeIcon }}</span>
      <h3 class="font-bold text-[#e2e8f0]">{{ event.title }}</h3>
      <span v-if="isAutoResolve" class="ml-auto text-xs text-[#475569] bg-[#1e293b] px-2 py-0.5 rounded">自动</span>
    </div>

    <div
      class="text-sm text-[#cbd5e1] mb-4 leading-relaxed cursor-pointer min-h-[2em]"
      @click="isTyping && skipTyping()"
    >
      {{ displayedText }}<span v-if="isTyping" class="inline-block w-0.5 h-4 bg-blue-400 ml-0.5 animate-pulse align-middle" />
    </div>

    <div v-if="showChoices && availableChoices.length > 0" class="space-y-2">
      <div v-if="isAutoResolve && autoChoiceId" class="text-xs text-[#64748b] mb-2 italic">
        ✨ 命运替你做出了选择
      </div>
      <div v-else-if="autoMode && autoChoiceId && !selectedChoiceId" class="text-xs text-[#64748b] mb-2 italic">
        🤖 自动模式将选择...
      </div>

      <div
        v-for="choice in availableChoices"
        :key="choice.id"
        class="w-full text-left px-4 py-3 rounded-lg border transition-all duration-300 text-sm"
        :class="[
          selectedChoiceId === choice.id
            ? 'border-blue-500 bg-blue-500/20 text-blue-300'
            : selectedChoiceId
              ? 'border-transparent bg-transparent text-[#475569] scale-95 opacity-40'
              : isAutoResolve
                ? 'border-[#334155]/50 bg-[#1e293b]/50 text-[#64748b]'
                : 'border-[#334155] bg-[#1e293b] hover:border-blue-500/50 hover:bg-blue-500/10 text-[#e2e8f0] cursor-pointer',
        ]"
        @click="!isAutoResolve && !selectedChoiceId && selectChoice(choice)"
      >
        <div class="flex items-center gap-2">
          <span v-if="!selectedChoiceId && !isAutoResolve" class="text-[#64748b]">▸</span>
          <span v-else-if="selectedChoiceId === choice.id" class="text-blue-400">✓</span>
          <span v-else class="text-[#475569]">·</span>
          <span>{{ choice.text }}</span>
        </div>
      </div>
    </div>

    <div v-else-if="showChoices && availableChoices.length === 0" class="text-xs text-[#64748b] italic">
      （这件事就这样发生了）
    </div>

    <!-- Countdown -->
    <div v-if="showCountdown" class="text-center mt-3 py-2">
      <span class="text-blue-400 font-mono text-lg font-bold">{{ countdown }}</span>
      <span class="text-[#64748b] text-sm ml-1">秒后自动继续</span>
    </div>
  </div>
</template>
