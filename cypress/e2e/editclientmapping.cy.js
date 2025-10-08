
/// <reference types="cypress" />

describe('Clients - create new client', () => {
    beforeEach(() => {
      cy.clearCookies();
      cy.clearLocalStorage();
  
      cy.session('jarvis-admin-session', () => {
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
  
    it('edit client successfully', () => {
        cy.contains('span', 'More Filters').click();
        cy.contains('.ant-select-selection-placeholder', 'Search by Status').parents('.ant-select') .find('.ant-select-selector').click({ force: true });
      
      cy.contains('.ant-select-item-option-content', 'Draft').click();
      cy.contains('span', 'Apply Filters').click();
      cy.get('a[href*="/edit"] svg.text-primary.hover-pointer').first().click({ force: true });
      cy.get('span.ant-select-selection-item[title="Draft"]').click({ force: true });
     // Click only the value (not the heading)
     cy.get('div.ant-select-item.ant-select-item-option[title="Potential"]:visible').click({ force: true });
     cy.get('input[placeholder="Enter platform ID"]')
     .click()
     .clear()
     .type('238683{enter}');
   
    
     //External mapping call
    cy.intercept('GET', '**/api/crm/clients/external_mapping*').as('externalMapping');
    cy.contains('span', 'Update').click({ force: true });

    cy.wait('@externalMapping').then((interception) => {
      const statusCode = interception.response?.statusCode;
    
      if (statusCode === 200) {
        cy.log('✅ External mapping created successfully (200)');
        // Continue next steps here
      } else if (statusCode === 422) {
        cy.log('⚠️ Mapping already exists — skipping creation.');
      } else {
        cy.log(`❌ External mapping failed. Status: ${statusCode || 'No response'}`);
      }
    });
    
    
    


    });
});