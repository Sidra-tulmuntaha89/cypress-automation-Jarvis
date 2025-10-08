describe('API examples with cy.request', () => {
  it('GET health returns 200', () => {
    cy.request('GET', '/admin/health').its('status').should('eq', 200);
  });

  it('POST login returns 200 or 302 (example)', () => {
    // Example body. Adjust to your API as needed.
    const body = {
      email: Cypress.env('USER_EMAIL') || 'user@example.com',
      password: Cypress.env('USER_PASSWORD') || 'password',
    };

    cy.request({
      method: 'POST',
      url: '/admin/api/login',
      failOnStatusCode: false, // allow 3xx or 4xx for demonstration
      body,
    }).then((resp) => {
      expect([200, 201, 302, 401]).to.include(resp.status);
    });
  });

  it('GET with auth header (conditional example)', () => {
    const token = Cypress.env('API_TOKEN');
    if (!token) {
      cy.log('Skipping: set API_TOKEN to run this example');
      return;
    }

    cy.request({
      method: 'GET',
      url: '/admin/api/me',
      headers: { Authorization: `Bearer ${token}` },
    })
      .its('status')
      .should('eq', 200);
  });
});


