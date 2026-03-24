<!-- src/components/FilmCard.vue -->
<template>
  <div class="film-card" @click="goToDetail">
    <img
      :src="film.img"
      :alt="film.title"
      class="film-poster"
    />
    <div class="film-info">
      <h3>{{ film.title }}</h3>
      <p>{{ film.release_date?.slice(0, 4) }} — ⭐ {{ film.vote_average?.toFixed(1) }}</p>
    </div>

    <!-- Bouton favoris — stoppe la propagation du clic -->
    <button
      class="fav-btn"
      :class="{ active: isFav }"
      @click.stop="toggleFavorite"
    >
      {{ isFav ? '❤️' : '🤍' }}
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

// defineProps : déclare les props attendues du parent
// Le parent passe : <FilmCard :film="filmObject" />
const props = defineProps({
  film: {
    type: Object,
    required: true
  },
  isFav: {
    type: Boolean,
    default: false
  }
})

// defineEmits : déclare les événements que ce composant peut émettre
const emit = defineEmits(['toggle-favorite'])

const router = useRouter()

function goToDetail() {
  router.push(`/film/${props.film.id}`)
}

function toggleFavorite() {
  // Émettre un événement vers le parent avec le film en payload
  emit('toggle-favorite', props.film)
}
</script>
<style scoped>

.film-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid #a72727;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.film-card:hover {
  background-color: #f0f0f0;
}


</style>
