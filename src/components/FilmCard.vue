<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useFavoriteStore } from '@/stores/favoriteStore.ts'
import type { Film } from '@/types'
import { useToast } from '@/composables/useToast'
import { usePosterUrl } from '@/composables/usePosterUrl'


const router = useRouter()
const favoriteStore = useFavoriteStore()

/**
 * Props object defining the properties for a component.
 *
 * @typedef {Object} Props
 * @property {Film} film - The film object that contains detailed information about a movie.
 */
const props = defineProps<{ film: Film }>()

const { showToast } = useToast()
const { getPosterUrl } = usePosterUrl()

function goToDetail(): void {
  router.push('/film/' + props.film.id)
}

/**
 * Toggles the favorite status of a film. If the film is currently marked as a favorite,
 * it will be removed from the favorites; otherwise, it will be added to the favorites.
 * A toast message is displayed to provide feedback on the action performed.
 *
 * @return {void} This method does not return any value.
 */
function toggleFavorite(): void {
  if (favoriteStore.isFavorite(props.film.id)) {
    favoriteStore.removeFavorite(props.film)
    showToast?.(`❌  ${props.film.title} retiré des favoris`)
  } else {
    favoriteStore.addFavorite(props.film)
    showToast?.(`❤️  ${props.film.title} ajouté aux favoris`)
  }
}

</script>

<template>
  <div class="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-violet-500 transition-all hover:scale-105 cursor-pointer group">

    <div class="relative" @click="goToDetail">
      <img
        :src="getPosterUrl(film.poster_path)"
        :alt="film.title"
        class="w-full object-cover"
      />
      <div class="absolute inset-0 bg-violet-900/20 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>

    <div class="p-3 flex flex-col gap-2">
      <h2
        @click="goToDetail"
        class="text-sm font-semibold text-white leading-tight line-clamp-2 hover:text-violet-400 transition-colors"
      >
        {{ film.title }}
      </h2>

      <div class="flex items-center justify-between">
        <span class="text-xs text-zinc-400">
          {{ film.release_date?.slice(0, 4) }}
        </span>
        <span class="text-xs text-zinc-400">
          ⭐ {{ film.vote_average?.toFixed(1) }}
        </span>
      </div>

      <button
        @click="toggleFavorite"
        class="w-full mt-1 py-1.5 rounded-lg text-xs font-medium transition-colors"
        :class="favoriteStore.isFavorite(film.id)
          ? 'bg-violet-600 hover:bg-violet-700 text-white'
          : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white'"
      >
        {{ favoriteStore.isFavorite(film.id) ? '❤️ Retirer' : '🤍 Ajouter' }}
      </button>
    </div>

  </div>
</template>
