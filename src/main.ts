import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './assets/main.css'

import App from './App.vue'
import router from './router'

/**
 * Create the Vue app and mount it to the DOM.
 */
createApp(App)
  .use(router)
  .use(createPinia())
  .mount('#app')
