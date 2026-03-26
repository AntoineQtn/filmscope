import { ref, onMounted } from 'vue'
import { getPopularFilms, searchFilms } from '@/services/tmdbService'
import type { Film } from '@/types'

/**
 * Custom composable function to manage films.
 * It provides functionality to load popular films, search for films based on a query, and handles loading and error states.
 * The function returns an object containing references to the films, loading state, error state, and a method to handle search.
 * The films are stored in a ref and can be accessed from outside the composable function.
 * The loading and error states are managed using refs.
 * The search functionality is implemented using the `searchFilms` function from the `tmdbService`.
 * The `onMounted` hook is used to load popular films when the component is mounted.
 * This ensures that the films are available when the component is first rendered.
 * The `handleSearch` method is used to perform search operations based on a query string.
 * If the query is an empty string, it loads popular films. Otherwise, it fetches films based on the query.
 * The function returns a promise that resolves when the search process is complete.
 * The loading and error states are managed using refs.
 *
 * @return {Object} An object containing the following properties and methods:
 * - `films` {Ref<Film[]>}: A ref holding the list of films.
 * - `isLoading` {Ref<boolean>}: A ref indicating whether the data is currently being loaded.
 * - `error` {Ref<string | null>}: A ref containing any error messages encountered during data fetching.
 * - `handleSearch` {Function}: A method to search for films based on a given query string.
 */
export function useFilms() {
  const films = ref<Film[]>([])
  const isLoading = ref<boolean>(false)
  const error = ref<string | null>(null)

  /**
   * Fetches the list of popular films and updates the films store with the retrieved data.
   * Handles loading and error states during the operation.
   * If the operation is successful, the `isLoading` and `error` refs are updated accordingly.
   * If an error occurs during the operation, the `error` ref is set to a user-friendly message.
   * Finally, the `isLoading` ref is set to false to indicate that the operation is complete.
   * The function returns a promise that resolves when the operation is complete.
   * 1. Sets the `isLoading` ref to true to indicate that data is being loaded.
   * 2. Sets the `error` ref to null to clear any previous error messages.
   * 3. Tries to fetch the list of popular films using the `getPopularFilms` function.
   * 4. If the operation is successful, updates the `films` ref with the retrieved data.
   * 5. Sets the `isLoading` ref to false to indicate that data loading is complete.
   * 6. If an error occurs during the operation, sets the `error` ref to a user-friendly message.
   * 7. Returns a promise that resolves when the operation is complete.
   *
   * @return {Promise<void>} A promise that resolves when the films are successfully loaded.
   */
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

  /**
   * Handles the search functionality for films based on the provided query.
   * If the query is an empty string, it loads popular films.
   * Otherwise, it fetches films based on the query and updates the films store with the results.
   * Handles loading and error states during the operation.
   * 1. If the query is an empty string, it loads popular films.
   * 2. Otherwise, it fetches films based on the query and updates the films store with the results.
   * 3. Handles loading and error states during the operation.
   * 4. Returns a promise that resolves when the search process is complete.
   *
   * @param {string} query - The search query string. If it is an empty string, popular films will be loaded.
   * @return {Promise<void>} A promise that resolves when the search process is complete.
   */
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

  /**
   *  OnMounted hook to load popular films when the component is mounted.
   *  This ensures that the films are available when the component is first rendered.
   *  It is called automatically by Vue when the component is created.
   *  https://vuejs.org/api/composition-api.html#onmounted
   */
  onMounted(() => loadPopularFilms())

  return {
    films,
    isLoading,
    error,
    handleSearch
  }
}
