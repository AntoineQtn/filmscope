import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FavoritesView from '../views/FavoritesView.vue'
import FilmDetailView from '@/views/FilmDetailView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {path: '/', component: HomeView},
    {path: '/favorites', component: FavoritesView},
    {path: '/film/:id', component: FilmDetailView},
  ],
})

export default router
