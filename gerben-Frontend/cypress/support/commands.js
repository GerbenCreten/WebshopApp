Cypress.Commands.add('login', (email, password) => {
  Cypress.log({
    displayName: 'login',
  });

  cy.intercept('/api/sessions').as('login');

  cy.visit('http://localhost:5173/login');

  cy.get('[data-cy=email-input]').clear();
  cy.get('[data-cy=email-input]').type(email);

  cy.get('[data-cy=password-input]').clear();
  cy.get('[data-cy=password-input]').type(password);

  cy.get('[data-cy=login-submit-button]').click();
  cy.wait('@login');
});

Cypress.Commands.add('logout', () => {
  Cypress.log({
    displayName: 'logout',
  });

  cy.visit('http://localhost:5173');
  cy.get('[data-cy=logout_btn]').click();
});
