/* global cy, describe, it, beforeEach */
// cypress/e2e/category.cy.js
// Tests for /categories with full network interception

const API_BASE = 'http://localhost:9000/api';

const userMe = { id: 1, name: 'alicesmith', email: 'alice@gmail.com' };
const userRoles = { id: 1, roles: '["user"]' };
const categoriesResponse = {
  items: [
    { id: 1, name: 'Electronics', description: 'Electronic devices', imgUrl: 'https://via.placeholder.com/150' },
    { id: 2, name: 'Clothing', description: 'Clothing items', imgUrl: 'https://via.placeholder.com/150' },
    { id: 3, name: 'Books', description: 'Books and literature', imgUrl: 'https://via.placeholder.com/150' },
    { id: 4, name: 'Home Appliances', description: 'Appliances for home use',
      imgUrl: 'https://via.placeholder.com/150' },
    { id: 5, name: 'Toys', description: 'Toys and games', imgUrl: 'https://via.placeholder.com/150' },
    { id: 6, name: 'Sports', description: 'Sporting goods', imgUrl: 'https://via.placeholder.com/150' },
  ],
};

// Expected sorted order (component sorts alphabetically by name)
const sortedNames = ['Books', 'Clothing', 'Electronics', 'Home Appliances', 'Sports', 'Toys'];

function interceptAuthAndCategories(success = true) {
  cy.intercept('GET', `${API_BASE}/users/me`, userMe).as('getMe');
  cy.intercept('GET', `${API_BASE}/users/me/roles`, userRoles).as('getRoles');
  if (success) {
    cy.intercept('GET', `${API_BASE}/categories`, categoriesResponse).as('getCategories');
  } else {
    cy.intercept('GET', `${API_BASE}/categories`, {
      statusCode: 500,
      body: { message: 'Internal server error' },
    }).as('getCategoriesFail');
  }
}

describe('Categories list (intercepted)', () => {
  beforeEach(() => {
    // Simulate authenticated session
    cy.window().then((win) => {
      win.localStorage.setItem('jwtToken', 'FAKE_TOKEN');
    });
  });

  it('loads and displays all categories in sorted order', () => {
    interceptAuthAndCategories();
    cy.visit('http://localhost:5173/categories');

    cy.wait(['@getMe', '@getRoles', '@getCategories']);

    cy.get('[data-cy=category-item]').should('have.length', sortedNames.length);
    sortedNames.forEach((name, idx) => {
      cy.get('[data-cy=category-name]').eq(idx).should('have.text', name);
    });
  });

  it('each category card shows description and image', () => {
    interceptAuthAndCategories();
    cy.visit('http://localhost:5173/categories');
    cy.wait('@getCategories');

    categoriesResponse.items.forEach((c) => {
      cy.contains('[data-cy=category-name]', c.name)
        .parents('[data-cy=category-item]')
        .within(() => {
          cy.get('[data-cy=category-description]').should('contain.text', c.description);
          cy.get('[data-cy=category-image]').should('have.attr', 'src', c.imgUrl);
        });
    });
  });

  it('shows roles in navbar (user) after fetching roles', () => {
    interceptAuthAndCategories();
    cy.visit('http://localhost:5173/categories');
    cy.wait('@getRoles');
    cy.get('[data-cy=user-roles]').should('contain.text', 'user');
  });

  it('shows error alert when categories endpoint fails', () => {
    interceptAuthAndCategories(false);
    cy.visit('http://localhost:5173/categories');
    cy.wait('@getCategoriesFail');
    cy.contains(/oops, something went wrong/i).should('exist');
  });
});
