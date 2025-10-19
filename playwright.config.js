const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'https://www.saucedemo.com',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'ui-tests',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'api-tests',
      use: { 
        baseURL: 'https://restful-booker.herokuapp.com'
      },
    }
  ],
});