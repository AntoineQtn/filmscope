export interface Film {
  id: number
  title: string
  overview: string
  poster_path: string | null
  release_date: string
  vote_average: number
  runtime?: number
  genres?: Genre[]
}

export interface Genre {
  id: number
  name: string
}

export interface TmdbListResponse {
  results: Film[]
  total_results: number
  total_pages: number
  page: number
}
