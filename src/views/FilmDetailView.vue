<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getFilmDetail } from '../services/tmdbService.ts'
import { useFavoriteStore } from '@/stores/favoriteStore.ts'
import { usePosterUrl } from '@/composables/usePosterUrl'
import type { Film } from '@/types'

const route = useRoute()
const router = useRouter()
const favoriteStore = useFavoriteStore()
const { getPosterUrlLarge } = usePosterUrl()


const film = ref<Film | null>(null)
const isLoading = ref<boolean>(false)
const error = ref<string | null>(null)

/**
 * Toggles the favorite status of the current film.
 * If the film is marked as a favorite, it will be removed from favorites.
 * If the film is not marked as a favorite, it will be added to favorites.
 *
 * @return {void} This method does not return a value.
 */
function toggleFavorite(): void {
  if (!film.value) return
  if (favoriteStore.isFavorite(film.value!.id)) {
    favoriteStore.removeFavorite(film.value!)
  } else {
    favoriteStore.addFavorite(film.value!)
  }
}

onMounted(async (): Promise<void> => {
  isLoading.value = true
  try {
    if(!route.params.id) return
    const response = await getFilmDetail(route.params.id)
    film.value = response.data
  } catch {
    error.value = 'Impossible de charger ce film.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div>
    <button
      @click="router.back()"
      class="mb-6 flex items-center gap-2 text-zinc-400 hover:text-violet-400 transition-colors"
    >
      ← Retour
    </button>

    <p v-if="isLoading" class="text-zinc-400 text-center py-12">
      Chargement...
    </p>
    <p v-else-if="error" class="text-red-400 text-center py-12">
      {{ error }}
    </p>

    <div v-else-if="film" class="flex gap-8">

      <div class="shrink-0">
        <img
          :src="getPosterUrlLarge(film.poster_path)"
          :alt="film.title"
          class="w-64 rounded-xl border border-zinc-800"
        />
      </div>

      <div class="flex flex-col gap-4">
        <h1 class="text-3xl font-bold text-white">{{ film.title }}</h1>

        <div class="flex items-center gap-4 text-sm text-zinc-400">
          <span>📅 {{ film.release_date?.slice(0, 4) }}</span>
          <span>⭐ {{ film.vote_average?.toFixed(1) }} / 10</span>
          <span v-if="film.runtime">🕐 {{ film.runtime }} min</span>
        </div>

        <div class="flex flex-wrap gap-2">
          <span
            v-for="genre in film.genres"
            :key="genre.id"
            class="bg-violet-900/50 text-violet-300 text-xs px-3 py-1 rounded-full border border-violet-800"
          >
            {{ genre.name }}
          </span>
        </div>

        <p class="text-zinc-300 leading-relaxed max-w-2xl">
          {{ film.overview || 'Aucun synopsis disponible.' }}
        </p>

        <button
          @click="toggleFavorite"
          class="self-start px-6 py-2 rounded-lg font-medium transition-colors"
          :class="favoriteStore.isFavorite(film.id)
            ? 'bg-violet-600 hover:bg-violet-700 text-white'
            : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white'"
        >
          {{ favoriteStore.isFavorite(film.id) ? '❤️ Retirer des favoris' : '🤍 Ajouter aux favoris' }}
        </button>
      </div>

    </div>
  </div>
</template>
