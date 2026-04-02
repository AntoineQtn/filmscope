describe('FilmScope', () => {

  beforeEach(() => {
    // Intercepte l'appel TMDB et retourne des données mock
    cy.intercept('GET', '**/movie/popular**', {
      fixture: 'films.json'
    }).as('getFilms')

    cy.visit('/')
    cy.get('#app').should('exist')
    cy.wait('@getFilms')
  })

  it('affiche la navbar', () => {
    cy.get('nav').should('exist')
    cy.get('nav').contains('FilmScope').should('be.visible')
  })

  it('affiche des films au chargement', () => {
    cy.get('img').should('have.length.greaterThan', 0)
    cy.contains('Your Heart Will not Be Broken').should('be.visible')
  })

  it('navigue vers la page détail au clic', () => {
    cy.get('h2').first().click()
    cy.url().should('include', '/film/1523145') // id du premier film
    cy.contains('← Retour').should('be.visible')
  })

  it('ajoute un film aux favoris', () => {
    cy.contains('🤍 Ajouter').first().click()
    cy.contains('❤️ Retirer').should('be.visible')
  })

  it('filtre les films via la recherche', () => {
    cy.intercept('GET', '**/search/movie**', { fixture: 'films.json' }).as('search')
    cy.get('input').type('Inception')
    cy.wait('@search')
    cy.get('img').should('have.length.greaterThan', 0)
  })

  it('le bouton reset vide la recherche', () => {
    cy.get('input').type('Inception')
    cy.contains('Reset').click()
    cy.get('input').should('have.value', '')
  })

})
