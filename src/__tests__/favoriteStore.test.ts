import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useFavoriteStore } from '@/stores/favoriteStore'
import type { Film } from '@/types'

/**
 * A mock representation of a film object.
 *
 * @type {Film}
 * @property {number} id - The unique identifier for the film.
 * @property {string} title - The title of the film.
 * @property {string} overview - A brief summary or description of the film.
 * @property {string} poster_path - The relative path to the poster image of the film.
 * @property {string} release_date - The release date of the film in YYYY-MM-DD format.
 * @property {number} vote_average - The average user rating of the film.
 */
const mockFilm: Film = {
  id: 1,
  title: 'Inception',
  overview: 'Un film de Nolan',
  poster_path: '/inception.jpg',
  release_date: '2010-07-16',
  vote_average: 8.8,
}

/**
 *  Unit tests for the favoriteStore.
 *  These tests cover the functionality of the favoriteStore, including adding, removing, and checking if a film is in the favorites list.
 *  It ensures that the store's state is correctly initialized, and that the methods for adding, removing, and checking favorites work as expected.
 *  The tests use a mock film object to simulate a film that can be added to or removed from the favorites list.
 *  The tests also check the behavior of the isFavorite and favoriteCount methods, which are used to determine if a film is in the favorites list.
 *  The tests use the vitest framework for testing Vue applications.
 *  The tests are written in TypeScript and use the Vitest plugin for Vue.
 *  The tests are designed to be run using the Vitest CLI.
 *  The tests can be run using the following command:
 *  'npm run test'
 */
describe('favoriteStore', () => {

  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('démarre avec une liste de favoris vide', () => {
    const store = useFavoriteStore()
    expect(store.favorites).toEqual([])
    expect(store.favoriteCount).toBe(0)
  })

  it('ajoute un film aux favoris', () => {
    const store = useFavoriteStore()
    store.addFavorite(mockFilm)
    expect(store.favorites).toHaveLength(1)
    expect(store.favorites[0].title).toBe('Inception')
  })

  it("n'ajoute pas un film déjà en favori", () => {
    const store = useFavoriteStore()
    store.addFavorite(mockFilm)
    store.addFavorite(mockFilm)
    expect(store.favorites).toHaveLength(1)
  })

  it('retire un film des favoris', () => {
    const store = useFavoriteStore()
    store.addFavorite(mockFilm)
    store.removeFavorite(mockFilm)
    expect(store.favorites).toHaveLength(0)
  })

  it('isFavorite retourne true si le film est en favori', () => {
    const store = useFavoriteStore()
    store.addFavorite(mockFilm)
    expect(store.isFavorite(1)).toBe(true)
  })

  it('isFavorite retourne false si le film est absent', () => {
    const store = useFavoriteStore()
    expect(store.isFavorite(99)).toBe(false)
  })

  it('favoriteCount retourne le bon nombre', () => {
    const store = useFavoriteStore()
    store.addFavorite(mockFilm)
    store.addFavorite({ ...mockFilm, id: 2, title: 'Interstellar' })
    expect(store.favoriteCount).toBe(2)
  })
})
