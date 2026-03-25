import { defineStore } from 'pinia'
import type { Film } from '@/types'

/**
 * useFavoriteStore is a Pinia store that manages a collection of favorite films.
 *
 * This store provides state, getters, and actions for working with a list of favorite films.
 * It allows adding, removing, and checking if a specific film is marked as a favorite, as well as
 * retrieving the total count of favorites.
 *
 * State:
 * - favorites: An array of Film objects representing the current list of favorite films.
 *
 * Getters:
 * - isFavorite: Checks if a film with a specified id is in the favorites list.
 * - favoriteCount: Returns the total number of films in the favorites list.
 *
 * Actions:
 * - addFavorite: Adds a film to the favorites list if it is not already marked as a favorite.
 * - removeFavorite: Removes a film from the favorites list based on its id.
 */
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
