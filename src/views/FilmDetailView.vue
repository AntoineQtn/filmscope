<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const films = [
  { id: 1, title: 'Inception', year: 2010, poster_url: 'https://placehold.co/200x300?text=Inception' },
  { id: 2, title: 'Interstellar', year: 2014, poster_url: 'https://placehold.co/200x300?text=Interstellar' },
  { id: 3, title: 'The Dark Knight', year: 2008, poster_url: 'https://placehold.co/200x300?text=Dark+Knight' },
]

const film = films.find(f => f.id === Number(route.params.id))

</script>
<template>
  <div>
    <div v-if="film">
      <img :src="film.poster_url" :alt="film.title" />
      <h1>{{ film.title }}</h1>
      <p>{{film.year}}</p>
    </div>
    <p v-else>Film introuvable.</p>
  </div>
</template>
