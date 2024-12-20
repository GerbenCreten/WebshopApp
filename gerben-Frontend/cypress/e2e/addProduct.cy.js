import { desc } from "framer-motion/client";

// cypress/e2e/addTransaction.cy.js
describe('Add and remove product', () => 
  {

  it('should add a transaction', () => {
    cy.login('bob@gmail.com' , '12345678');

    cy.visit('http://localhost:5173/products/add'); 

    cy.get('[data-cy=product-name-input]').type('Burger'); 
    cy.get('[data-cy=product-user-input]').select(3); 
    cy.get('[data-cy=product-category-input]').select(2);
    cy.get('[data-cy=product-description-input]').type('A delicious burger');
    cy.get('[data-cy=product-img-input]').type('image.com');
    cy.get('[data-cy=product-price-input]').type('10');
    cy.get('[data-cy=save-product-button]').click();
    cy.get('[data-cy=save-product-button]').click();

    cy.get('[data-cy=product-name]').eq(5).contains('Burger');
    cy.get('[data-cy=product-price]').eq(5).contains('10'); 
 
  });
});
describe('remove product', () => {
  it('should remove a product', () => {
    cy.login('bob@gmail.com' , '12345678');

    cy.visit('http://localhost:5173/products'); 
    cy.get('[data-cy=delete-product-button]').eq(5).click();
    cy.get('[data-cy=product-item]').should('have.length', 5);
  });
});


describe('Product Form Validation', () => {
  
  beforeEach(() => {
    cy.login('bob@gmail.com' , '12345678');

    cy.visit('http://localhost:5173/products/add');
  });


  it('should show error when price is less than 0.01', () => {
    
    cy.get('[data-cy=product-name-input]').type('Burger');
    cy.get('[data-cy=product-price-input]').type('0');
    cy.get('[data-cy=save-product-button]').click();
    cy.get('[data-cy=product-price-input]').parent().find('.chakra-form__error-message')
      .should('contain', 'min 0.01');
  });

  it('should show error when name is not filled in', () => {
    cy.login('bob@gmail.com' , '12345678');

    cy.get('[data-cy=product-name-input]').click();
    cy.get('[data-cy=product-description-input]').click();
    cy.get('[data-cy=product-name-error]').should('contain', 'Name is required');
  });

});
