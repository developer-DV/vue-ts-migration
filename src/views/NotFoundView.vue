<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="page empty-state">
    <h1>404</h1>
    <p class="muted">Такой страницы нет.</p>
    <RouterLink :to="{ name: 'board' }" class="btn btn--primary btn--md">На доску</RouterLink>
  </section>
</template>
