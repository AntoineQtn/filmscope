import axios from 'axios'
import type { Film, TmdbListResponse } from '@/types'

/**
 * API instance configured for accessing The Movie Database (TMDb) API.
 * This instance is created using the `axios.create` method.
 * The `axios` library is used to make HTTP requests to the TMDb API.
 * The API key is retrieved from environment variables using the `import.meta.env` object.
 * The API key is used to authenticate requests to the TMDb API.
 * The language is set to French ('fr-FR') for the API responses.
 * The base URL for the TMDb API is 'https://api.themoviedb.org/3'.
 * The API key is passed as a query parameter in the request URL.
 * The language is passed as a query parameter in the request URL.
 * The response data is parsed as a JSON object using the `axios.get` method.
 * The response data is returned as a Promise.
 *
 * This axios instance is pre-configured with the following options:
 * - `baseURL`: The base URL is set to 'https://api.themoviedb.org/3'.
 * - `params.api_key`: The API key for authenticating requests, retrieved from environment variables.
 * - `params.language`: The language for the API responses, set to French ('fr-FR').
 *
 * Use this instance to make requests to the TMDb API with the predefined settings.
 */
const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: 'fr-FR'
  }
})

/**
 * Fetches a list of popular films from the API.
 * The request is made to the '/movie/popular' endpoint of the TMDb API.
 * The response data is parsed as a JSON object using the `axios.get` method.
 * The response data is returned as a Promise.
 * The Promise resolves to the response object containing the popular films data.
 *
 * @return {Promise<TmdbListResponse>} A promise that resolves to the response object containing popular films data.
 */
export function getPopularFilms() {
  return api.get<TmdbListResponse>('/movie/popular')
}

/**
 * Searches for films based on the provided query string.
 * The request is made to the '/search/movie' endpoint of the TMDb API with the query parameter.
 *
 * @param {string} query - The search query string to look for film titles.
 * @return {Promise<TmdbListResponse>} A promise that resolves with the response containing the list of films matching the query.
 */
export function searchFilms(query: string) {
  return api.get<TmdbListResponse>('/search/movie', { params: { query } })
}

/**
 * Fetches details for a specific film based on its ID.
 * The request is made to the '/movie/{id}' endpoint of the TMDb API.
 * @param id
 */
export function getFilmDetail(id: string | string[]) {
  return api.get<Film>(`/movie/${id}`)
}
export default api
