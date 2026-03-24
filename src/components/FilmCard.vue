<script setup lang="ts">

const props = defineProps({
  film: Object
})

const emit = defineEmits(['add-favorite'])

</script>
<template>

  <div>
    <img :src="film.poster_url" :alt="film.title" />
    <h2>{{film.title}}</h2>
    <p>{{film.year}}</p>
    <button @click="emit('add-favorite', film)">Ajouter aux favoris</button>/>
  </div>

</template>
<style scoped>

</style>
