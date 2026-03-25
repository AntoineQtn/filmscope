import axios from 'axios'
import type { Film, TmdbListResponse } from '@/types'

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: 'fr-FR'
  }
})

export function getPopularFilms() {
  return api.get<TmdbListResponse>('/movie/popular')
}

export function searchFilms(query: string) {
  return api.get<TmdbListResponse>('/search/movie', { params: { query } })
}

export function getFilmDetail(id: string | string[]) {
  return api.get<Film>(`/movie/${id}`)
}
export default api
