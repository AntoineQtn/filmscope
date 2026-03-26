import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FavoritesView from '../views/FavoritesView.vue'
import FilmDetailView from '@/views/FilmDetailView.vue'

/**
 * The `router` variable defines the Vue Router instance for the application.
 * It uses the `createRouter` function to configure routing options and manage
 * navigation between views. The routes define the mapping between URL paths
 * and their corresponding Vue components.
 * The `createWebHistory` function is used to create a router history for web
 * applications, which is essential for client-side routing.
 * The `router` variable is exported as the default export of the module.
 * This allows other parts of the application to import and use the router configuration.
 *
 * Properties:
 * - history: Specifies the type of router history, using `createWebHistory` for
 *   HTML5 history mode.
 * - routes: An array of route objects specifying paths and components.
 *   - `/`: Maps to the `HomeView` component.
 *   - `/favorites`: Maps to the `FavoritesView` component.
 *   - `/film/:id`: Maps to the `FilmDetailView` component, where `:id` is a
 *     dynamic segment representing the film's ID.
 */
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {path: '/', component: HomeView},
    {path: '/favorites', component: FavoritesView},
    {path: '/film/:id', component: FilmDetailView},
  ],
})

export default router
