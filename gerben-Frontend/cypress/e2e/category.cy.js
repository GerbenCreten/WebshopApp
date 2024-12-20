describe('Categories list', () => {

  beforeEach(() => {
    cy.login('bob@gmail.com' , '12345678');
  });

  it('should show the categories', () => {
    cy.intercept(
      'GET',
      'http://localhost:9000/api/categories',
      { fixture: 'categories.json' },
    );

    cy.visit('http://localhost:5173/categories');
    cy.get('[data-cy=category-item]').should('have.length', 2);
    cy.get('[data-cy=category-name]').eq(0).contains('Fietsen');
    cy.get('[data-cy=category-description]').eq(0).should('contain', 'Alle soorten fietsen');
  });

  it('should show a loading indicator for a very slow response', () => {
    cy.intercept(
      'http://localhost:9000/api/categories',
      (req) => {
        req.on('response', (res) => {
          res.setDelay(1000);
        });
      },
    ).as('slowResponse');

    cy.visit('http://localhost:5173/categories');
    cy.get('[data-cy=loader]').should('be.visible');
    cy.wait('@slowResponse');
    cy.get('[data-cy=loader]').should('not.exist');
  });

  it('should show all categories for the search term "Acc"', () => {
    cy.visit('http://localhost:5173/categories');
    cy.intercept(
      'GET',
      'http://localhost:9000/api/categories',
      { fixture: 'categories.json' },
    );
    cy.get('[data-cy=categories_search_input]').type('Acc');
    cy.get('[data-cy=categories_search_btn]').click();

    cy.get('[data-cy=category-item]').should('have.length', 1);
    cy.get('[data-cy=category-name]').eq(0).contains(/Accessoires/);
  });

  it('should show a message when no categories are found', () => {
    cy.visit('http://localhost:5173/categories');

    cy.get('[data-cy=categories_search_input]').type('xyz');
    cy.get('[data-cy=categories_search_btn]').click();

    cy.get('[data-cy=no_categories_message]').should('exist');
  });

  it('should show an error if the API call fails', () => {
    cy.intercept(
      'GET',
      'http://localhost:9000/api/categories',
      {
        statusCode: 500,
        body: {
          error: 'Internal server error',
        },
      },
    );
    cy.visit('http://localhost:5173/categories');

    cy.get('[data-cy=axios_error_message]').should('exist');
  });
});
