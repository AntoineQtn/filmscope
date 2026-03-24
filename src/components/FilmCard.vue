<script setup lang="ts">

import {useRouter} from 'vue-router'
const router = useRouter()

const props = defineProps({
  film: Object
})

const emit = defineEmits(['add-favorite'])

function goToDetail(){
  router.push('/film/' + props.film.id)
}

</script>
<template>

  <div>
    <img :src="film.poster_url" :alt="film.title" />
    <h2 @click="goToDetail" style="cursor:pointer">{{film.title}}</h2>
    <p>{{film.year}}</p>
    <button @click="emit('add-favorite', film)">Ajouter aux favoris</button>
  </div>

</template>
<style scoped>

</style>
