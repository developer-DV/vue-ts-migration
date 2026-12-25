<script setup lang="ts">
import { onMounted, provide } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import NotificationList from '@/components/NotificationList.vue'
import { createNotifier, NOTIFIER_KEY } from '@/composables/useNotifications'
import { useUsersStore } from '@/stores/users'

const notifier = createNotifier()
provide(NOTIFIER_KEY, notifier)

const usersStore = useUsersStore()

onMounted(async () => {
  await usersStore.loadUsers()
  if (usersStore.error) {
    notifier.notify('Не удалось загрузить список пользователей', 'error', 5000)
  }
})
</script>

<template>
  <div class="app">
    <header class="app-header">
      <RouterLink :to="{ name: 'board' }" class="logo">
        <img src="/favicon.svg" alt="" width="28" height="28" />
        TaskFlow
      </RouterLink>
      <nav class="app-nav">
        <RouterLink :to="{ name: 'board' }">Доска</RouterLink>
        <RouterLink :to="{ name: 'stats' }">Статистика</RouterLink>
      </nav>
    </header>

    <main class="app-main">
      <RouterView />
    </main>

    <NotificationList :items="notifier.items" @dismiss="notifier.dismiss" />
  </div>
</template>
