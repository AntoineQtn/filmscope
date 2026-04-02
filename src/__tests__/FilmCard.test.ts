import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createRouter, createWebHashHistory } from 'vue-router'
import FilmCard from '@/components/FilmCard.vue'
import type { Film } from '@/types'

const mockFilm: Film = {
  id: 1,
  title: 'Inception',
  overview: 'Un film de Nolan',
  poster_path: '/inception.jpg',
  release_date: '2010-07-16',
  vote_average: 8.8,
}

const router = createRouter({
  history: createWebHashHistory(),
  routes: [{ path: '/', component: { template: '<div />' } }]
})

vi.mock('@/composables/useToast', () => ({
  useToast: () => ({
    showToast: vi.fn()
  })
}))

describe('FilmCard', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('affiche le titre du film', () => {
    const wrapper = mount(FilmCard, {
      props: { film: mockFilm },
      global: { plugins: [router] }
    })
    expect(wrapper.text()).toContain('Inception')
  })

  it("affiche l'année de sortie", () => {
    const wrapper = mount(FilmCard, {
      props: { film: mockFilm },
      global: { plugins: [router] }
    })
    expect(wrapper.text()).toContain('2010')
  })

  it('affiche le bouton Ajouter si non favori', () => {
    const wrapper = mount(FilmCard, {
      props: { film: mockFilm },
      global: { plugins: [router] }
    })
    expect(wrapper.text()).toContain('Ajouter')
  })

  it('affiche le bouton Retirer après ajout aux favoris', async () => {
    const wrapper = mount(FilmCard, {
      props: { film: mockFilm },
      global: { plugins: [router] }
    })

    await wrapper.find('button').trigger('click')

    expect(wrapper.text()).toContain('Retirer')
  })

  it("affiche l'image avec la bonne URL", () => {
    const wrapper = mount(FilmCard, {
      props: { film: mockFilm },
      global: { plugins: [router] }
    })
    const img = wrapper.find('img')
    expect(img.attributes('src')).toBe('https://image.tmdb.org/t/p/w200/inception.jpg')
  })

  it('affiche le placeholder si poster_path est null', () => {
    const wrapper = mount(FilmCard, {
      props: { film: { ...mockFilm, poster_path: null } },
      global: { plugins: [router] }
    })
    const img = wrapper.find('img')
    expect(img.attributes('src')).toContain('placehold.co')
  })
})
