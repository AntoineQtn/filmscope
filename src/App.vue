<script setup>
const films = [
  { id: 1, title: 'Inception', year: 2010, poster_url: 'https://placehold.co/200x300?text=Inception' },
  { id: 2, title: 'Interstellar', year: 2014, poster_url: 'https://placehold.co/200x300?text=Interstellar' },
  { id: 3, title: 'The Dark Knight', year: 2008, poster_url: 'https://placehold.co/200x300?text=Dark+Knight' },
]
</script>

<template>
  <div>
    <h1>FilmScope</h1>
    <p>{{ films.length }} films disponibles</p>

    <p v-if="films.length === 0">Aucun film disponible pour le moment</p>

    <div v-else>
      <div v-for="film in films" :key="film.id">
        <img :src="film.poster_url" :alt="film.title" />
        <h2>{{film.title}}</h2>
        <p>{{film.year}}</p>
      </div>
    </div>

    <h2>{{films[0].title}}</h2>
    <p>Année : {{films[0].year}}</p>
    <img :src="films[0].poster_url" alt="Poster du film">
  </div>
</template>
