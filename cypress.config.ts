import { defineConfig } from 'cypress'

export default defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: 'http://localhost:5173',
    screenshotOnRunFailure: false,
    defaultCommandTimeout: 8000,
    setupNodeEvents(on, config) {},
  },

  component: {
    devServer: {
      framework: 'vue',
      bundler: 'vite',
    },
  },
})
