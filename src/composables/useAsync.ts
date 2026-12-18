import { ref, shallowRef, type Ref, type ShallowRef } from 'vue'

interface UseAsyncReturn<TResult, TArgs extends unknown[]> {
  data: ShallowRef<TResult>
  error: Ref<Error | null>
  loading: Ref<boolean>
  run: (...args: TArgs) => Promise<TResult | undefined>
}

export function useAsync<TArgs extends unknown[], TResult>(
  fn: (...args: TArgs) => Promise<TResult>,
  initialValue: TResult
): UseAsyncReturn<TResult, TArgs> {
  const data: ShallowRef<TResult> = shallowRef(initialValue)
  const error = ref<Error | null>(null)
  const loading = ref(false)

  async function run(...args: TArgs): Promise<TResult | undefined> {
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
