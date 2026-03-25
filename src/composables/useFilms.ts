import { ref, onMounted } from 'vue'
import { getPopularFilms, searchFilms } from '@/services/tmdbService'
import type { Film } from '@/types'

export function useFilms() {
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

  async function handleSearch(query: string): Promise<void> {
    if (query === '') {
      loadPopularFilms()
      return
    }
    isLoading.value = true
    error.value = null
    try {
      const response = await searchFilms(query)
      films.value = response.data.results
    } catch {
      error.value = 'Erreur lors de la recherche.'
    } finally {
      isLoading.value = false
    }
  }

  onMounted(() => loadPopularFilms())

  return {
    films,
    isLoading,
    error,
    handleSearch
  }
}
