<template>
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

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import SearchBar from '@/components/SearchBar.vue'
import FilmCard from '@/components/FilmCard.vue'
import { useFavoriteStore } from '@/stores/favoriteStore'
import { getPopularFilms, searchFilms, getFilmDetail, getPosterUrl } from '@/services/tmdbService'

const favoriteStore = useFavoriteStore()

const searchQuery = ref('')
const popularFilms = ref([])
const searchResults = ref([])
const isLoading = ref(false)
const error = ref(null)

// Afficher les résultats de recherche ou les films populaires
const displayedFilms = computed(() =>
  searchQuery.value ? searchResults.value : popularFilms.value
)

async function loadFilms() {
  isLoading.value = true
  error.value = null
  try {
    popularFilms.value = await getPopularFilms()
  } catch (e) {
    error.value = e
  } finally {
    // finally s'exécute toujours, même en cas d'erreur
    isLoading.value = false
  }
}

// watch : réagit aux changements de searchQuery
// { debounce n'est pas natif — utiliser setTimeout ou une lib }
watch(searchQuery, async (newQuery) => {
  if (!newQuery) {
    searchResults.value = []
    return
  }
  isLoading.value = true
  try {
    searchResults.value = await searchFilms(newQuery)
  } finally {
    isLoading.value = false
  }
})

// onMounted : chargement initial au montage du composant
onMounted(() => {
  loadFilms()
  favoriteStore.initStore()
})
</script>
