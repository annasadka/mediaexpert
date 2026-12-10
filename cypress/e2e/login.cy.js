const sel = {
  cookiesAccept: '#onetrust-accept-btn-handler',
  accountIcon: '#account-utility',
  email: 'input[type="email"]',
  password: 'input[type="password"]',
  submit: '//*[@id="section_login-box"]/div/form/button'
}


describe('Media Expert – logowanie z menu', () => {
  beforeEach(() => {
    cy.visit('https://www.mediaexpert.pl/');
    cy.get('body').then(($body) => {
      if ($body.find(sel.cookiesAccept).length) {
        cy.get(sel.cookiesAccept).click();
      }
    });
  });

  it('loguje do konta', () => {
    cy.get(sel.accountIcon).first().click();
    cy.contains('a, button', /zaloguj się/i).should('be.visible').click();
    cy.get(sel.email).should('be.visible');
    cy.get(sel.email).type(Cypress.env('ME_EMAIL'));
    cy.get(sel.password).type(Cypress.password('ME_PASSWORD'));
    cy.get(sel.submit).click();
    cy.url({ timeout: 1500 }).should('include', '/profile');
  });
});
