describe('Media Expert – logowanie', () => {
  it('otwiera stronę logowania', () => {
    cy.visit('https://www.mediaexpert.pl/login');
    cy.url().should('include', '/login');
  });
});