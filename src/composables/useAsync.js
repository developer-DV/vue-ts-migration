import { ref, shallowRef } from 'vue'

export function useAsync(fn, initialValue) {
  const data = shallowRef(initialValue)
  const error = ref(null)
  const loading = ref(false)

  async function run(...args) {
    loading.value = true
    error.value = null
    try {
      data.value = await fn(...args)
      return data.value
    } catch (e) {
      error.value = e instanceof Error ? e : new Error(String(e))
      return undefined
    } finally {
      loading.value = false
    }
  }

  return { data, error, loading, run }
}
