import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from '../App.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: { template: '<div />' } },
    { path: '/favorites', component: { template: '<div />' } }
  ]
})

describe('App', () => {
  it('affiche la navbar', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia(), router]
      }
    })

    expect(wrapper.text()).toContain('FilmScope')
    expect(wrapper.text()).toContain('Accueil')
    expect(wrapper.text()).toContain('Favoris')
  })
})
