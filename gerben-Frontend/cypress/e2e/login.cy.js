// cypress/e2e/login.cy.js
/* global cy, describe, it, beforeEach, expect */

describe('Login Form', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/login');
  });

  it('should display the login form', () => {
    cy.get('form').should('be.visible');
    cy.get('input#email').should('be.visible');
    cy.get('input#password').should('be.visible');
    cy.get('button[type="submit"]').should('be.visible');
  });

  it('should login successfully with valid admin credentials (bob)', () => {
    cy.intercept('POST', '**/sessions').as('loginReq');
    cy.get('input#email').clear().type('bob@gmail.com');
    cy.get('input#password').clear().type('12345678');
    cy.get('button[type="submit"]').click();
    cy.wait('@loginReq');
    cy.url({ timeout: 10000 }).should('match', /\/($|home|products|categories)/); // redirected to homepage or root
    cy.window().then((win) => {
      expect(win.localStorage.getItem('jwtToken')).to.exist;
    });
    cy.get('[data-cy=logout]').should('be.visible');
    cy.get('[data-cy=user-roles]').should('contain.text', 'admin');
  });

  it('should login successfully with normal user (alice)', () => {
    cy.intercept('POST', '**/sessions').as('loginReq2');
    cy.get('input#email').clear().type('alice@gmail.com');
    cy.get('input#password').clear().type('12345678');
    cy.get('button[type="submit"]').click();
    cy.wait('@loginReq2');
    cy.get('[data-cy=logout]').should('be.visible');
    cy.get('[data-cy=user-roles]').should('not.contain.text', 'admin');
  });

  it('should login successfully with seller (charlotte)', () => {
    cy.intercept('POST', '**/sessions').as('loginReq3');
    cy.get('input#email').clear().type('charlotte@gmail.com');
    cy.get('input#password').clear().type('12345678');
    cy.get('button[type="submit"]').click();
    cy.wait('@loginReq3');
    cy.get('[data-cy=user-roles]').should('contain.text', 'seller');
  });

  it('should show validation error for invalid email (native HTML5)', () => {
    cy.get('input#email').clear().type('invalid-email');
    cy.get('input#password').clear().type('12345678');
    cy.get('button[type="submit"]').click();
    cy.get('input#email:invalid').should('exist');
  });

  it('should show validation error for empty email', () => {
    cy.get('input#password').clear().type('12345678');
    cy.get('button[type="submit"]').click();
    cy.contains('Email is required').should('be.visible');
  });

  it('should show validation error for empty password', () => {
    cy.get('input#email').clear().type('alice@gmail.com');
    cy.get('button[type="submit"]').click();
    cy.contains('Password is required').should('be.visible');
  });

  it('should reset the form when Cancel is clicked', () => {
    cy.get('input#email').type('alice@gmail.com');
    cy.get('input#password').type('12345678');
    cy.get('[data-cy=login-cancel-button]').click();
    cy.get('input#email').should('have.value', '');
    cy.get('input#password').should('have.value', '');
  });

  it('should navigate to registration page', () => {
    cy.get('[data-cy=register-link-button]').click();
    cy.url().should('include', '/register');
  });
});
