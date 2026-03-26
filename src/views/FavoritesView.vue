<script setup lang="ts">
import { useFavoriteStore } from '@/stores/favoriteStore.ts'
import FilmCard from '../components/FilmCard.vue'

/**
 * Use the favoriteStore to manage the list of favorite films.
 */
const favoriteStore = useFavoriteStore()
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-white">Mes Favoris</h1>
      <span class="bg-violet-900/50 text-violet-300 text-sm px-3 py-1 rounded-full border border-violet-800">
        {{ favoriteStore.favoriteCount }} film(s)
      </span>
    </div>

    <div
      v-if="favoriteStore.favorites.length === 0"
      class="flex flex-col items-center justify-center py-24 gap-4 text-zinc-500"
    >
      <span class="text-6xl">🎬</span>
      <p class="text-lg">Aucun favori pour l'instant.</p>
      <RouterLink
        to="/"
        class="text-violet-400 hover:text-violet-300 transition-colors text-sm"
      >
        Découvrir des films →
      </RouterLink>
    </div>

    <div
      v-else
      class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
    >
      <FilmCard
        v-for="film in favoriteStore.favorites"
        :key="film.id"
        :film="film"
      />
    </div>
  </div>
</template>
