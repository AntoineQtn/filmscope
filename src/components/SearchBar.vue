<script setup lang="ts">
import { ref } from 'vue'

/**
 * `emit` is a function used to emit custom events for a component.
 * It defines the structure of the events and their payloads.
 * The `emit` function is typically used in Vue 3 components to trigger events.
 *
 * Event Name:
 * - `search`: Triggered when a search action occurs. It requires a single payload of type `string`,
 *   representing the value related to the search.
 *
 * This function is typically employed in Vue 3 components using the `defineEmits` utility.
 */
const emit = defineEmits<{
  search: [value: string]
}>()

const inputValue = ref<string>('')

/**
 * Handles input events by emitting a 'search' event with the current input value.
 * This allows for real-time search functionality in the application.
 * The emitted value is the current input value.
 *
 * @return {void} Does not return a value.
 */
function handleInput(): void {
  emit('search', inputValue.value)
}

/**
 * Resets the input field value to an empty string and emits a 'search' event with an empty string as the payload.
 * Typically used to clear user input and reset associated search or filter functionality.
 * It emits a 'search' event with an empty string as the payload, effectively clearing the input field.
 *
 * @return {void} Does not return a value.
 */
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
