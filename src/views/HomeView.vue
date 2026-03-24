<script setup>
import { ref, computed } from 'vue'
import FilmCard from '@/components/FilmCard.vue'
import SearchBar from '@/components/SearchBar.vue'

const films = [
  { id: 1, title: 'Inception', year: 2010, poster_url: 'https://placehold.co/200x300?text=Inception' },
  { id: 2, title: 'Interstellar', year: 2014, poster_url: 'https://placehold.co/200x300?text=Interstellar' },
  { id: 3, title: 'The Dark Knight', year: 2008, poster_url: 'https://placehold.co/200x300?text=Dark+Knight' },
]

const searchTerm = ref('')

function handleSearch(value) {
  searchTerm.value = value
}

const filteredFilms = computed(() => {
  if (searchTerm.value === '') return films
  return films.filter(film =>
    film.title.toLowerCase().includes(searchTerm.value.toLowerCase())
  )
})

function handleFavorite(film){
  console.log('Ajouté aux favoris: ', film.title)
}

</script>

<template>
  <div>
    <h1>FilmScope</h1>

    <SearchBar @search="handleSearch" />

    <p>{{ filteredFilms.length }} résultat(s)</p>

    <p v-if="filteredFilms.length === 0">Aucun film trouvé.</p>

    <div v-else>
      <FilmCard
        v-for="film in filteredFilms"
        :key="film.id"
        :film="film"
        @add-favorite="handleFavorite"
      />
    </div>
  </div>
</template>
