<script setup lang="ts">

import { useRoute } from 'vue-router'
import AppNavBar from '@/components/AppNavBar.vue'

const route = useRoute()
console.log(route)

</script>

<template>
  <h1>Welcome to FilmScope!</h1>
  <RouterView />
  <AppNavBar />

  <p>
    Visit <a href="https://www.themoviedb.org/" target="_blank" rel="noopener">themoviedb.org</a> to read
    documentation about the api
  </p>
</template>

<style scoped>

:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;
  color-scheme: light dark;
  color: rgba(255, 255, 255, 0.87);
  background-color: #242424;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-text-size-adjust: 100%;
  height: 100vh;
  width: 100vw;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 1rem;
  margin: 0;
  padding: 0;
}


</style>
