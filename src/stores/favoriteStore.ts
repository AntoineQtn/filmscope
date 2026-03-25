import { defineStore } from 'pinia'
import type { Film } from '@/types'

export const useFavoriteStore = defineStore('favorites', {
  state: () => ({
    favorites: [] as Film[],
  }),

  getters: {
    isFavorite:
      (state) =>
      (id: number): boolean => {
        return state.favorites.some((f) => f.id === id)
      },
    favoriteCount: (state): number => state.favorites.length,
  },

  actions: {
    addFavorite(film: Film): void {
      if (!this.isFavorite(film.id)) {
        this.favorites.push(film)
      }
    },
    removeFavorite(film: Film): void {
      this.favorites = this.favorites.filter((f) => f.id !== film.id)
    },
  },
})
