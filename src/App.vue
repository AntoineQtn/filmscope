<template>
  <div class="min-h-screen bg-zinc-950 text-white">
    <nav class="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
      <RouterLink class="text-xl font-bold text-violet-400 tracking-wide" to="/">🎬 FilmScope</RouterLink>
      <div class="flex gap-6">
        <RouterLink
          to="/"
          class="text-zinc-300 hover:text-violet-400 transition-colors"
          active-class="text-violet-400 font-semibold"
        >
          Accueil
        </RouterLink>
        <RouterLink
          to="/favorites"
          class="text-zinc-300 hover:text-violet-400 transition-colors"
          active-class="text-violet-400 font-semibold"
        >
          Favoris
          <span class="ml-1 bg-violet-600 text-white text-xs px-2 py-0.5 rounded-full">
            ({{ favoriteStore.favoriteCount }})
          </span>
        </RouterLink>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto px-6 py-8">
      <RouterView />
    </main>

  </div>
</template>

<script setup lang="ts">
import { useFavoriteStore } from '@/stores/favoriteStore.ts'
const favoriteStore = useFavoriteStore()
</script>
