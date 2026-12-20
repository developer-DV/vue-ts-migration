import { defineStore } from 'pinia'
import { computed } from 'vue'
import { fetchUsers } from '@/api/users'
import { useAsync } from '@/composables/useAsync'
import type { User } from '@/types'

export const useUsersStore = defineStore('users', () => {
  const { data: users, loading, error, run } = useAsync(fetchUsers, [])

  const usersById = computed(() => new Map(users.value.map((user) => [user.id, user])))

  function getUser(id: number | null | undefined): User | undefined {
    if (id === null || id === undefined) return undefined
    return usersById.value.get(id)
  }

  async function loadUsers(): Promise<void> {
    if (users.value.length > 0 || loading.value) return
    await run()
  }

  return { users, loading, error, getUser, loadUsers }
})
