describe('General', () => {


  it('should login', () => {
    cy.login('bob@hogent.be', '12345678');
  });
});
