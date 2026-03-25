<template>
<div>
  <h1>Mes Favoris</h1>

  <p v-if="favoriteStore.favorites.length === 0">
    Aucun favori pour l'instant.
  </p>

  <div v-else>
    <FilmCard
      v-for="film in favoriteStore.favorites"
      :key="film.id"
      :film="film"
      />
  </div>

</div>
</template>
<script setup>
import FilmCard from '@/components/FilmCard.vue'
import { useFavoriteStore } from '@/stores/favoriteStore'
const favoriteStore = useFavoriteStore()
</script>
<style scoped></style>
