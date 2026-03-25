<script setup lang="ts">
import { ref, onMounted } from 'vue'
import FilmCard from '@/components/FilmCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import { getPopularFilms, searchFilms } from '@/services/tmdbService.ts'
import type { Film } from '@/types'

const films = ref<Film[]>([])
const isLoading = ref<boolean>(false)
const error = ref<string | null>(null)

async function loadPopularFilms(): Promise<void> {
  isLoading.value = true
  error.value = null
  try {
    const response = await getPopularFilms()
    films.value = response.data.results
  } catch {
    error.value = 'Impossible de charger les films.'
  } finally {
    isLoading.value = false
  }
}

async function handleSearch(value: string): Promise<void> {
  if (value === '') {
    loadPopularFilms()
    return
  }
  isLoading.value = true
  error.value = null
  try {
    const response = await searchFilms(value)
    films.value = response.data.results
  } catch {
    error.value = 'Impossible de charger les films.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => loadPopularFilms())
</script>

<template>
  <div>
    <SearchBar @search="handleSearch" />

    <p v-if="isLoading" class="text-zinc-400 text-center py-12">
      Chargement...
    </p>
    <p v-else-if="error" class="text-red-400 text-center py-12">
      {{ error }}
    </p>

    <template v-else>
      <p class="text-zinc-400 text-sm mb-6">
        {{ films.length }} résultat(s)
      </p>

      <p v-if="films.length === 0" class="text-zinc-400 text-center py-12">
        Aucun film trouvé.
      </p>

      <TransitionGroup
        tag="div"
        v-else
        appear
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
      >
        <FilmCard
          v-for="(film, index) in films"
          :key="film.id"
          :film="film"
          :style="{ transitionDelay: index * 50 + 'ms' }"
        />
      </TransitionGroup>
    </template>
  </div>
</template>
