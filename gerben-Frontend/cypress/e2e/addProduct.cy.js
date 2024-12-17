import { desc } from "framer-motion/client";

// cypress/e2e/addTransaction.cy.js
describe('Add and remove product', () => {
  it('should add a transaction', () => {
    cy.visit('http://localhost:5173/products/add'); 

    cy.get('[data-cy=product-name-input]').type('Burger'); 
    cy.get('[data-cy=product-user-input]').select(3); 
    cy.get('[data-cy=product-category-input]').select(2);
    cy.get('[data-cy=product-description-input]').type('A delicious burger');
    cy.get('[data-cy=product-img-input]').type('image.com');
    cy.get('[data-cy=product-price-input]').type('10');
    cy.get('[data-cy=save-product]').click();
    cy.get('[data-cy=save-product]').click();

    cy.get('[data-cy=product-name]').eq(5).contains('Burger');
    cy.get('[data-cy=product-price]').eq(5).contains('10'); 
 
  });
});
describe('remove product', () => {
  it('should remove a product', () => {
    cy.visit('http://localhost:5173/products'); 
    cy.get('[data-cy=product-delete]').eq(5).click();
    cy.get('[data-cy=product-list]').should('have.length', 5);
  });
});


describe('Product Form Validation', () => {
  
  beforeEach(() => {
    cy.visit('http://localhost:5173/products/add');
  });


  it('should show error when price is less than 0.01', () => {
    cy.get('[data-cy=product-name-input]').type('Burger');
    cy.get('[data-cy=product-price-input]').type('0');
    cy.get('[data-cy=save-product]').click();
    cy.get('[data-cy=product-price-input]').parent().find('.chakra-form__error-message')
      .should('contain', 'min 0.01');
  });

  it('should show error when name is not filled in', () => {
    cy.get('[data-cy=product-name-input]').click();
    cy.get('[data-cy=product-description-input]').click();
    cy.get('[data-cy=product-name-error]').should('contain', 'Name is required');
  });

});
