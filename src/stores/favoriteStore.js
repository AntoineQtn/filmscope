import { defineStore } from 'pinia'

export const useFavoriteStore = defineStore('favorites', {
  state: () => ({
    favorites: []
  }),

  getters: {
    isFavorite: (state) => (id) => {
      return state.favorites.some(f => f.id === id)
    },
    favoriteCount: (state) => state.favorites.length
  },

  actions: {
    addFavorite(film) {
      if (!this.isFavorite(film.id)) {
        this.favorites.push(film)
      }
    },
    removeFavorite(film) {
      this.favorites = this.favorites.filter(f => f.id !== film.id)
    }
  }
})
