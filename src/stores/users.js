import { defineStore } from 'pinia'
import { computed } from 'vue'
import { fetchUsers } from '@/api/users'
import { useAsync } from '@/composables/useAsync'

export const useUsersStore = defineStore('users', () => {
  const { data: users, loading, error, run } = useAsync(fetchUsers, [])

  const usersById = computed(() => new Map(users.value.map((user) => [user.id, user])))

  function getUser(id) {
    if (id === null || id === undefined) return undefined
    return usersById.value.get(id)
  }

  async function loadUsers() {
    if (users.value.length > 0 || loading.value) return
    await run()
  }

  return { users, loading, error, getUser, loadUsers }
})
