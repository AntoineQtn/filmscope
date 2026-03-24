<!-- src/views/FilmDetailView.vue -->
<template>
  <div class="film-detail">
    <button @click="router.back()">← Retour</button>

    <div v-if="film">
      <h1>{{ film.title }}</h1>
      <p>{{ film.overview }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// useRoute() : accès aux infos de la route courante (params, query...)
const route = useRoute()
// useRouter() : navigation programmatique
const router = useRouter()

const film = ref(null)

onMounted(() => {
  // route.params.id contient la valeur du :id dans l'URL
  const id = Number(route.params.id)
  // Jour 2 : chercher dans les données mock
  // Jour 3 : remplacer par un appel API
  film.value = allFilms.find(f => f.id === id) ?? null
})
</script>
<style scoped></style>
