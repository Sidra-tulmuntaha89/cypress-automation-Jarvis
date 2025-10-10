describe('basic checks', () => {
    beforeEach(() => {
      cy.visit('/');
    });
    it('verifies title and URL', () => {
      cy.title().should('include', 'Cypress');
      cy.url().should('include', 'example.cypress.io');
    });
  });

  describe('content assertions', () => {
    beforeEach(() => {
      cy.visit('/');
    });
    it('checks visible text', () => {
      cy.contains('Kitchen Sink').should('be.visible');
      cy.contains('a', 'Commands').should('exist');
    });
  });

  describe('interactions', () => {
    it('visits query page and filters', () => {
      cy.visit('/commands/querying');
      cy.contains('h1, h2', 'Querying').should('be.visible');
      cy.contains('code', 'cy.get').should('be.visible');
    });
  });