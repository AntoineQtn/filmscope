<script setup>

import { ref } from 'vue'

const emit = defineEmits(['search'])

const inputValue = ref('')


function handleInput(){
  emit('search', inputValue.value)
}

function resetInput(){
  inputValue.value = ''
  emit('search', '')
}

</script>
<template>

  <div>
    <input
      v-model="inputValue"
      @input="handleInput"
      placeholder="Rechercher un film..."
    />
    <button @click="resetInput">Reset</button>
  </div>

</template>
<style scoped>

</style>
