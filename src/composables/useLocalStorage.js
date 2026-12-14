import { ref, watch } from 'vue'

export function useLocalStorage(key, defaultValue, validate) {
  function read() {
    try {
      const raw = localStorage.getItem(key)
      if (raw === null) return defaultValue
      // TODO(ts): JSON.parse возвращает any — присвоить результат переменной типа unknown
      const parsed = JSON.parse(raw)
      if (validate && !validate(parsed)) {
        console.warn(`[useLocalStorage] Некорректные данные по ключу "${key}", используется значение по умолчанию`)
        return defaultValue
      }
      return parsed
    } catch {
      return defaultValue
    }
  }

  const state = ref(read())

  watch(
    state,
    (value) => {
      localStorage.setItem(key, JSON.stringify(value))
    },
    { deep: true, immediate: true },
  )

  return state
}
