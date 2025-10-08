// Add custom Cypress commands here
// A resilient login helper that tries common selectors.

Cypress.Commands.add('login', (email, password) => {
  const username = email || Cypress.env('USER_EMAIL') || Cypress.env('USERNAME');
  const pwd = password || Cypress.env('USER_PASSWORD') || Cypress.env('PASSWORD');

  if (!username || !pwd) {
    throw new Error('Missing credentials: set USER_EMAIL and USER_PASSWORD in Cypress env or pass to cy.login(email, password)');
  }

  const typeInto = (selectorUnion, value) => {
    return cy.get(selectorUnion, { timeout: 15000 }).first().should('be.visible').clear().type(value, { delay: 0 });
  };

  const typeIntoFirstExisting = (candidates, value) => {
    cy.get('body', { timeout: 15000 }).then(($body) => {
      const selector = candidates.find((sel) => $body.find(sel).length > 0);
      if (!selector) {
        throw new Error(`Could not find any of the selectors: ${candidates.join(' | ')}`);
      }
      cy.get(selector).first().should('be.visible').clear().type(value, { delay: 0 });
    });
  };

  const clickSubmit = () => {
    return cy.contains('button, [type="submit"], a', /login|sign in|submit|continue/i, { timeout: 15000 })
      .first()
      .scrollIntoView()
      .click({ force: true });
  };

  const performLoginSteps = () => {
    const emailCandidates = [
      'form input[type="email"]',
      'form input[name="email"]',
      'form input#email',
      'form input[name="username"]',
      'form input#username',
      'form input[placeholder*="email"]',
      'form input[aria-label*="email"]',
      'input[type="email"]',
      'input[name="email"]',
      'input#email',
      'input[name="username"]',
      'input#username',
      'input[placeholder*="email"]',
      'input[aria-label*="email"]',
      'input[id*="user"]',
      'input[name*="user"]',
      'input[name*="identifier"]',
      'input[id*="login"]',
    ];
    typeIntoFirstExisting(emailCandidates, username);

    const passwordCandidates = [
      'form input[type="password"]',
      'form input[name="password"]',
      'form input#password',
      'form input[placeholder*="password"]',
      'form input[aria-label*="password"]',
      'input[type="password"]',
      'input[name="password"]',
      'input#password',
      'input[placeholder*="password"]',
      'input[aria-label*="password"]',
    ];
    typeIntoFirstExisting(passwordCandidates, pwd);

    clickSubmit();
  };

  // Visit the explicit admin login page
  cy.visit('/admin/login');

  // If there is an option to login via Email, click it first
  cy.contains('button, a', /login with email/i, { timeout: 10000 })
    .then(($btn) => {
      if ($btn.length) {
        cy.wrap($btn.first()).scrollIntoView().click({ force: true });
      }
    });

  cy.location('origin', { timeout: 20000 }).then((originBefore) => {
    const tryInline = () => {
      // Attempt login on the current origin
      performLoginSteps();
    };

    // First try on same-origin (no cy.origin)
    cy.get('body', { timeout: 15000 }).then(($body) => {
      const hasAnyInput = $body.find('input').length > 0;
      if (hasAnyInput) {
        tryInline();
      } else {
        // If the login form is not on the same origin, use cy.origin
        cy.location('origin', { timeout: 20000 }).then((currentOrigin) => {
          if (currentOrigin !== originBefore) {
            cy.origin(currentOrigin, { args: { } }, () => {
              // Inside auth provider origin
              // Retry steps here
              const typeLocal = (selectorUnion, value) => {
                cy.get(selectorUnion, { timeout: 20000 }).first().should('be.visible').clear().type(value, { delay: 0 });
              };
              const clickLocal = () => {
                cy.contains('button, [type="submit"], a', /login|sign in|submit|continue/i, { timeout: 20000 })
                  .first()
                  .scrollIntoView()
                  .click({ force: true });
              };
              typeLocal('input[type="email"], input[name="email"], input#email, input[name="username"], input#username, input[id*="user"], input[name*="user"], input[name*="identifier"], input[id*="login"]', Cypress.env('USER_EMAIL'));
              typeLocal('input[type="password"], input[name="password"], input#password', Cypress.env('USER_PASSWORD'));
              clickLocal();
            });
          } else {
            // As a fallback, try to click any visible Login link/button to expose the form
            cy.contains(/login|sign in/i, { matchCase: false }).first().click({ force: true });
            tryInline();
          }
        });
      }
    });
  });
});
