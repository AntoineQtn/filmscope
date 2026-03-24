<template>
  <div>Favorites</div>
  <RouterView />
  <AppNavBar />
  <div>
    <SearchBar v-model="searchQuery" />

    <!-- État de chargement -->
    <div v-if="isLoading" class="loading">Chargement...</div>

    <!-- État d'erreur -->
    <div v-else-if="error" class="error">
      Erreur : {{ error.message }}
      <button @click="loadFilms">Réessayer</button>
    </div>

    <!-- Données chargées -->
    <div v-else class="film-grid">
      <FilmCard
        v-for="film in displayedFilms"
        :key="film.id"
        :film="film"
        :is-fav="favoriteStore.isFavorite(film.id)"
        @toggle-favorite="favoriteStore.toggleFavorite"
      />
    </div>
  </div>

</template>
<script setup lang="ts">
import FilmCard from '@/components/FilmCard.vue'
import SearchBar from '@/components/SearchBar.vue'


</script>
<style scoped></style>
