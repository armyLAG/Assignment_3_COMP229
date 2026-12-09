describe('Portfolio Services Page', () => {
  it('visits the portfolio and displays all services', () => {
    cy.visit('http://localhost:5173')

    cy.contains('Services').click()

    cy.contains('Web Development').should('be.visible')
    cy.contains('Programming').should('be.visible')
    cy.contains('Database Development').should('be.visible')
  })
})