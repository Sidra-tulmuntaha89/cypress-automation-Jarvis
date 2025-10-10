// <reference types="cypress" />

describe('Clients - create new client', () => {
    beforeEach(() => {
     cy.clearCookies();
      cy.clearLocalStorage();
    

     cy.session('jarvis-admin-session-new1', () => {
        cy.visit('/admin/login');
        cy.wait(3000);
        cy.contains('Login with Email').click();
        cy.get('input[name="email"]').type(Cypress.env('USER_EMAIL'));
        cy.get('input[type="password"]').type(Cypress.env('USER_PASSWORD'), { log: false });
        cy.get('button[type="submit"]').click();
        cy.url().should('include', '/admin').and('not.include', '/login');
      }, { cacheAcrossSpecs: true });
  
      cy.visit('/admin/crm/clients');
      cy.url().should('include', '/admin/crm/clients');
    });
  
    it('Edit opportunity', () => {
        cy.wait(3000);
        cy.contains('span', 'More Filters').click();
        cy.contains('.ant-select-selection-placeholder', 'Search by Status').parents('.ant-select') .find('.ant-select-selector').click({ force: true });
      
        cy.get('div.ant-select-item-option[title="Potential"]') .should('be.visible') .first().click({ force: true });
        cy.wait(3000);

            cy.contains('span', 'Apply Filters').click();
            cy.wait(3000);


      cy.get('svg.text-primary.hover-pointer').filter('[viewBox="0 0 512 512"]').first() .click({ force: true });
      cy.contains('div[role="tab"]', 'Opportunities').should('be.visible').click({ force: true });
   
    cy.get('a.table__action-icon').first().invoke('removeAttr', 'target').scrollIntoView().click({ force: true });
    cy.contains('span', 'Edit', { timeout: 10000 })
    .scrollIntoView()
    .should('be.visible')
    .click({ force: true });
    cy.wait(3000);
    cy.get('input.ant-radio-input[type="radio"][value="packages"]')
    .should('exist')
    .check({ force: true });
    cy.contains('span.ant-select-selection-placeholder', 'Select Package')
  .should('be.visible')
  .click({ force: true });
    cy.contains('Starter').click();
    cy.get('body').click(0, 0);

    cy.contains('span.ant-select-selection-placeholder', 'Select Duration')
  .should('be.visible')
  .click({ force: true });
  cy.contains('1 Year').click();
    cy.get('body').click(0, 0);
    cy.contains('span.ant-select-selection-placeholder', 'Select payment plan')
  .should('be.visible')
  .click({ force: true });
  cy.contains('Upfront').click();
    cy.get('body').click(0, 0);

    // Intercept the PUT API request
cy.intercept('PUT', '**/api/crm/opportunities/*').as('updateOpportunity');

// Click the Update button
cy.contains('span', 'Update').should('be.visible').click({ force: true });

// Wait for the request and verify the response
cy.wait('@updateOpportunity').then((interception) => {
  expect(interception.response.statusCode).to.eq(200);
  cy.log('✅ Opportunity updated successfully!');
});
});
});
