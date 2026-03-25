<template>
  <div class="min-h-screen bg-zinc-950 text-white">
    <nav class="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
      <RouterLink class="text-xl font-bold text-violet-400 tracking-wide" to="/"
        >🎬 FilmScope</RouterLink
      >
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
      <RouterView v-slot="{ Component }">
        <Transition
          enter-active-class="transition-all duration-200 ease-out"
          enter-from-class="opacity-0 translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition-all duration-200 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
          mode="out-in"
        >
          <component :is="Component" :key="$route.path" />
        </Transition>
      </RouterView>
    </main>

    <ToastNotification :visible="toastVisible" :message="toastMessage" />

  </div>
</template>

<script setup lang="ts">
import { useToast } from '@/composables/useToast'
import { useFavoriteStore } from '@/stores/favoriteStore'
import ToastNotification from '@/components/ToastNotification.vue'

const favoriteStore = useFavoriteStore()
const { toastVisible, toastMessage } = useToast()

</script>
