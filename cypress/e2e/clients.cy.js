// /// <reference types="cypress" />


// describe('Clients - create new client', () => {
  
//     //Cache an authenticated session
//     beforeEach(() => {
//         cy.clearCookies();
//         cy.clearLocalStorage();
    
//     cy.session('jarvis-admin-session', () => {
//       cy.visit('/admin/login');
//       cy.wait(3000);
//       cy.contains('Login with Email').click();
//       cy.get('input[name="email"]').type(Cypress.env('USER_EMAIL'));
//       cy.get('input[type="password"]').type(Cypress.env('USER_PASSWORD'), { log: false });
//       cy.get('button[type="submit"]').click();
//       cy.url().should('include', '/admin').and('not.include', '/login');
//     }, { cacheAcrossSpecs: true });

//     // Start from Clients page
//     cy.visit('/admin/crm/clients');
//     cy.url().should('include', '/admin/crm/clients');
//   });

//   it('clicks Add Client button', () => {
//     // Use provided selector to open the new client flow
//     cy.contains('span', 'Add Client', { timeout: 20000 }).click();

//     // Enter phone number in the specified field
//     cy.get('input[placeholder="55 123 XXXX"]', { timeout: 20000 })
//       .click()
//       .type('555313114{enter}');

//     // Verify we are on the add client form via visible title
//     cy.contains('div', 'Add Client Information', { timeout: 20000 }).should('be.visible');

//     // First click Save to surface required field validations
//     cy.contains('span', 'Save', { timeout: 20000 }).click();


//     // Provided selectors to test: contact name and designation dropdown
//     cy.get('input[placeholder="Enter name"]').click().type('test sidra client');
//     cy.get('#clientDesignation').click({ force: true });

// // 2. Select "Manager" from the dropdown
// cy.contains('.ant-select-item-option-content', 'Manager').click({ force: true });

// // 3. Verify that "Manager" is now selected
// cy.get('.ant-select-selection-item').should('have.text', 'Manager');
// cy.get('input[placeholder="Enter business name"]').click().type('sidra test client');
// cy.get('input[placeholder="Please Select Location"]').click();
// cy.contains('Riyadh').click();
// cy.contains('button', 'Done').click();


// cy.get('.ant-select-selector').contains('Select source').click({ force: true });
// cy.contains('REGA').click({ force: true });
// cy.get('#clientType').click({ force: true }); 
// cy.contains('Developer').click({ force: true });
// cy.get('.ant-select-selector').contains('Enter platform type').click({ force: true });
// cy.contains('User').click({ force: true });
// cy.get('.ant-select-selector').contains('Select classification').click({ force: true });
// cy.contains('Tier A').click({ force: true });
// cy.get('.ant-select-selector').contains('Select sales channel').click({ force: true });
// cy.contains('Field Sales').click({ force: true });
// // cy.contains('button', 'Save').click();
// // cy.wait(30000);
// //API call
// cy.intercept('POST', '**/api/crm/clients').as('createClient');

// cy.contains('span', 'Save').click({ force: true });

// cy.wait('@createClient').then((interception) => {
//   expect(interception.response.statusCode).to.eq(201);
//   //cy.log('✅ Client created successfully:', createdClient.client.id);

//   cy.url({timeout:10000}).should('include', '/client').and('include', '/detail');
// });



// cy.url().should('include', '/client').and('include', '/detail');

//   });
// });


//new code 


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
  
    it('Creates a new client successfully', () => {
      cy.contains('span', 'Add Client', { timeout: 20000 }).click();
  
      // Generate random phone number (starts with 55)
      const generatePhone = () => `55${Math.floor(100000 + Math.random() * 9000000)}`;

      let randomPhone = generatePhone();
      cy.log(`📱 Using phone number: ${randomPhone}`);
  
      cy.get('input[placeholder="55 123 XXXX"]', { timeout: 20000 })
        .click()
        .clear()
        .type(`${randomPhone}{enter}`);
  
      // Wait for system response after typing number
      cy.wait(2000);
  
      // Check for duplicate number or existing client
      cy.get('body').then(($body) => {
        if (
          $body.text().includes('already exists') ||
          $body.text().includes('Client found') ||
          $body.text().includes('Existing client')
        ) {
          cy.log(`⚠️ Client with number ${randomPhone} already exists. Trying new number...`);
          randomPhone = generatePhone();
          cy.log(`🔁 Retrying with number: ${randomPhone}`);
          cy.get('input[placeholder="55 123 XXXX"]').clear().type(`${randomPhone}{enter}`);
          cy.wait(2000);
          cy.get('body').should('not.contain', 'already exists');
        } else {
          cy.log(`✅ Number ${randomPhone} is available — proceeding.`);
        }
      });
  
      // Verify we are on the add client form
      cy.contains('div', 'Add Client Information', { timeout: 20000 }).should('be.visible');
  
      // Trigger validations
      cy.contains('span', 'Save', { timeout: 20000 }).click();
  
      // Fill required fields
      cy.get('input[placeholder="Enter name"]').click().type('test sidra client');
      cy.get('#clientDesignation').click({ force: true });
      cy.contains('.ant-select-item-option-content', 'Manager').click({ force: true });
      cy.get('.ant-select-selection-item').should('have.text', 'Manager');
  
      cy.get('input[placeholder="Enter business name"]').click().type('sidra test client');
      cy.get('input[placeholder="Please Select Location"]').click();
      cy.contains('Riyadh').click();
      cy.contains('button', 'Done').click();
  
      cy.get('.ant-select-selector').contains('Select source').click({ force: true });
      cy.contains('REGA').click({ force: true });
  
      cy.get('#clientType').click({ force: true });
      cy.contains('Developer').click({ force: true });
  
      cy.get('.ant-select-selector').contains('Enter platform type').click({ force: true });
      cy.contains('User').click({ force: true });
  
      cy.get('.ant-select-selector').contains('Select classification').click({ force: true });
      cy.contains('Tier A').click({ force: true });
  
      cy.get('.ant-select-selector').contains('Select sales channel').click({ force: true });
      cy.contains('Field Sales').click({ force: true });
  
      // Intercept API call for client creation
      cy.intercept('POST', '**/api/crm/clients').as('createClient');
  
      cy.contains('span', 'Save').click({ force: true });
  
      // Wait for API response and verify creation
      cy.wait('@createClient', { timeout: 30000 }).then((interception) => {
        expect(interception.response.statusCode).to.eq(201);
        const createdClient = interception.response.body;
        cy.log(`✅ Client created successfully with ID: ${createdClient?.client?.id || 'Unknown'}`);
      });
  
      // Verify redirection to detail page
      cy.url({ timeout: 20000 }).should('include', '/client').and('include', '/detail');
    });
  });
  