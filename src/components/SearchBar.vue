<!-- src/components/SearchBar.vue -->
<template>
  <div class="search-bar">
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      placeholder="Rechercher un film..."
      type="search"
    />
    <button @click="$emit('update:modelValue', '')">✕</button>
  </div>
</template>

<script setup>
// Pattern v-model personnalisé sur un composant
// Le parent peut écrire : <SearchBar v-model="query" />
defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}
</style>
