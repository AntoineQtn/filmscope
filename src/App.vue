<template>
  <div>
    <nav>
      <router-link to="/">Accueil</router-link>
      <router-link to="/favorites">Favoris ({{favoriteStore.favoriteCount}})</router-link>
    </nav>
    <router-view />
  </div>
</template>

<script setup>
import { useFavoriteStore } from '@/stores/favoriteStore'
const favoriteStore = useFavoriteStore()
</script>
