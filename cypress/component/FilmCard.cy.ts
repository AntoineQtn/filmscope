import FilmCard from '../../src/components/FilmCard.vue'
import { createPinia } from 'pinia'
import type { Film } from '../../src/types'

const mockFilm: Film = {
  id: 1,
  title: 'Inception',
  overview: 'Un film de Nolan',
  poster_path: '/inception.jpg',
  release_date: '2010-07-16',
  vote_average: 8.8,
}

describe('FilmCard', () => {
  beforeEach(() => {
    cy.mount(FilmCard, {
      props: { film: mockFilm },
      global: {
        plugins: [createPinia()]
      }
    })
  })

  it('affiche le titre du film', () => {
    cy.contains('Inception').should('be.visible')
  })

  it("affiche l'année de sortie", () => {
    cy.contains('2010').should('be.visible')
  })

  it('affiche le bouton Ajouter par défaut', () => {
    cy.contains('🤍 Ajouter').should('be.visible')
  })

  it('bascule en Retirer après un clic', () => {
    cy.contains('🤍 Ajouter').click()
    cy.contains('❤️ Retirer').should('be.visible')
  })

  it("affiche l'image avec la bonne URL", () => {
    cy.get('img')
      .should('have.attr', 'src', 'https://image.tmdb.org/t/p/w200/inception.jpg')
  })
})
