## Cypress Basics: Quick Learning Guide

This guide shows core Cypress patterns with short examples you can copy into specs.

### Run tests

```bash
npx cypress open
npx cypress run
```

### Project config

- baseUrl is set in `cypress.config.js`. Then you can `cy.visit('/')`.
- Env vars go in `cypress.env.json` or via `--env KEY=value`.

### Test structure

```javascript
describe('suite name', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('does something', () => {
    cy.get('nav').should('be.visible');
  });
});
``` 

### Navigation

```javascript
cy.visit('/');                // relative to baseUrl
cy.visit('/admin/login');     // specific page
cy.go('back');                // browser back
cy.reload();
```

### Finding elements

```javascript
cy.get('[data-cy="login"]');            // preferred: test id
cy.contains('button', 'Login');           // by text
cy.get('form').within(() => {
  cy.get('input[name="email"]').type('me@example.com');
});
cy.findByRole?.('button', { name: /submit/i }); // if using @testing-library/cypress
```

### Interactions

```javascript
cy.get('input').clear().type('Hello');
cy.get('button').click();
cy.get('select').select('Option A');
cy.get('input[type="checkbox"]').check();
cy.get('input[type="file"]').selectFile('cypress/fixtures/example.json');
```

### Assertions

```javascript
cy.get('#title').should('be.visible');
cy.get('input').should('have.value', 'Hello').and('be.enabled');
cy.url().should('include', '/dashboard');
cy.title().should('match', /Dashboard/i);
cy.get('.item').its('length').should('be.gte', 1);
```

### Network: intercept and wait

```javascript
// Stub a GET
cy.intercept('GET', '/api/users', { fixture: 'users.json' }).as('getUsers');
cy.visit('/users');
cy.wait('@getUsers');

// Assert request/response
cy.intercept('POST', '/api/login').as('login');
cy.get('[data-cy="login"]').click();
cy.wait('@login').its('response.statusCode').should('eq', 200);
```

### Direct HTTP calls

```javascript
cy.request('GET', '/api/health').its('status').should('eq', 200);
cy.request({ method: 'POST', url: '/api/login', body: { email: 'a', password: 'b' } })
  .its('status')
  .should('eq', 200);
```

### Fixtures

```javascript
// cypress/fixtures/user.json → { "email": "a@b.com", "password": "x" }
cy.fixture('user').then((u) => {
  cy.get('[data-cy="email"]').type(u.email);
  cy.get('[data-cy="password"]').type(u.password);
});
```

### Custom commands

```javascript
// cypress/support/commands.js
Cypress.Commands.add('loginAs', (email, password) => {
  cy.visit('/admin/login');
  cy.contains('Login with Email').click();
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password);
  cy.contains(/^login$/i).click();
});

// usage in spec
cy.loginAs(Cypress.env('USER_EMAIL'), Cypress.env('USER_PASSWORD'));
```

### Aliases and reuse

```javascript
cy.get('[data-cy="card"]').as('cards');
cy.get('@cards').should('have.length.at.least', 1);

cy.intercept('GET', '/api/items').as('items');
cy.wait('@items').then(({ response }) => {
  expect(response.body).to.have.property('data');
});
```

### Timeouts, waiting, and retries

- Cypress auto-retries `cy.get`, `cy.contains`, `cy.request`, `cy.intercept` waits.
- Prefer waiting on elements or `@aliases` over `cy.wait(ms)`.

```javascript
cy.get('[data-cy="toast"]', { timeout: 20000 }).should('contain', 'Saved');
```

### Viewport, screenshots, videos

```javascript
cy.viewport(1280, 800);
cy.screenshot('after-login');
// videos/screenshots auto when running headless (configurable)
```

### Debugging tips

```javascript
cy.pause();          // pause in open mode
cy.debug();          // log subject to console
cy.log('step', 1);   // custom message
```

### Good selector strategy

- Prefer stable attributes like `data-cy` or `data-test`.
- Avoid brittle CSS, text that changes, or dynamic indexes.

### Example: small end-to-end flow

```javascript
describe('create todo', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/todos', { fixture: 'todos.empty.json' }).as('getTodos');
    cy.visit('/todos');
    cy.wait('@getTodos');
  });

  it('adds a todo and sees it rendered', () => {
    cy.intercept('POST', '/api/todos').as('createTodo');
    cy.get('[data-cy="new-todo"]').type('Buy milk');
    cy.contains('button', 'Add').click();
    cy.wait('@createTodo').its('response.statusCode').should('eq', 201);
    cy.contains('[data-cy="todo-item"]', 'Buy milk').should('be.visible');
  });
});
```

### Common gotchas

- Do not store things in variables and use later; use Cypress chains or aliases.
- Avoid hard `cy.wait(1000)`; wait on elements or network calls instead.
- Keep tests independent; set state per test (`beforeEach`).

### Where to put things

- Specs: `cypress/e2e/*.cy.js`
- Reusable helpers: `cypress/support/commands.js`
- Test data: `cypress/fixtures/*.json`

That’s it. Start small: visit a page, find one element, click it, assert the result. Add network stubs as your flows grow.


