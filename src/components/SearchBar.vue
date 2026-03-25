<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  search: [value: string]
}>()

const inputValue = ref<string>('')

function handleInput(): void {
  emit('search', inputValue.value)
}

function resetInput(): void {
  inputValue.value = ''
  emit('search', '')
}
</script>

<template>
  <div class="flex gap-3 mb-8">
    <input
      v-model="inputValue"
      @input="handleInput"
      placeholder="Rechercher un film..."
      class="flex-1 border border-zinc-700 focus:border-violet-500 focus:outline-none text-white placeholder-zinc-500 rounded-lg px-4 py2 transition-colors"
    />
    <button
      @click="resetInput"
      class="bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-400 hover:text-white rounded-lg px-4 py-2 transition-colors"
    >
      X Reset
    </button>
  </div>
</template>
