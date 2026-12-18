import { ref, watch, type Ref } from 'vue'

export function useLocalStorage<T>(
  key: string,
  defaultValue: T,
  validate?: (value: unknown) => value is T,
): Ref<T> {
  function read(): T {
    try {
      const raw = localStorage.getItem(key)
      if (raw === null) return defaultValue
      const parsed: unknown = JSON.parse(raw)
      // Без валидатора данные не проверяются: вызывающий код сам отвечает за их формат
      if (!validate) return parsed as T
      if (!validate(parsed)) {
        console.warn(`[useLocalStorage] Некорректные данные по ключу "${key}", используется значение по умолчанию`)
        return defaultValue
      }
      return parsed
    } catch {
      return defaultValue
    }
  }

  // ref() типизирует значение как UnwrapRef<T>; вложенных ref-ов в данных из JSON нет, поэтому это T
  const state = ref(read()) as Ref<T>

  watch(
    state,
    (value) => {
      localStorage.setItem(key, JSON.stringify(value))
    },
    { deep: true, immediate: true },
  )

  return state
}
