<!-- src/components/AppNavbar.vue -->
<template>
  <nav class="navbar">
    <RouterLink to="/">🎬 FilmScope</RouterLink>
    <RouterLink to="/favorites">❤️ Favoris</RouterLink>
  </nav>
</template>

<!-- RouterLink ajoute automatiquement la classe .router-link-active
     sur le lien correspondant à la route courante -->

<style scoped>
.router-link-active {
  font-weight: bold;
  border-bottom: 2px solid currentColor;
  padding-bottom: 2px;
  color: #000;
  text-decoration: none;
  margin-right: 10px;
  display: inline-block;
}
</style>
