describe('Admin login', () => {
  it('logs in and reaches the dashboard', () => {
    cy.visit('/admin/login');
    cy.contains('Login with Email').click();
    cy.get('input[name="email"]').clear().type(Cypress.env('USER_EMAIL'));
    cy.get('input[type="password"]').clear().type(Cypress.env('USER_PASSWORD'), { log: false });
    cy.get('button[type="submit"]').click();
    cy.url({ timeout: 30000 }).should('include', '/admin').and('not.include', '/login');
  });
});


