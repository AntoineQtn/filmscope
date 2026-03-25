<script setup lang="ts">

import {useRouter} from 'vue-router'
import { useFavoriteStore } from '@/stores/favoriteStore'

const router = useRouter()
const favoriteStore = useFavoriteStore()
const props = defineProps({
  film: Object
})

function goToDetail(){
  router.push('/film/' + props.film.id)
}
function toggleFavorite(){
  if(favoriteStore.isFavorite(props.film.id)){
    favoriteStore.removeFavorite(props.film)
  }else{
    favoriteStore.addFavorite(props.film)
  }
}

</script>
<template>

  <div>
    <img :src="film.poster_url" :alt="film.title" @click="goToDetail" style="cursor: pointer" />
    <h2 @click="goToDetail" style="cursor:pointer">{{film.title}}</h2>
    <p>{{film.year}}</p>
    <button @click="toggleFavorite">
      {{favoriteStore.isFavorite(film.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}}
    </button>
  </div>

</template>
<style scoped>

</style>
