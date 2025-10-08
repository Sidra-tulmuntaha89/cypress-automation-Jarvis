const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://staging-bayut-sa.jarvisempg.com',
    setupNodeEvents(on, config) {
      // implement node event listeners here
      return config;
    },
  },
});
