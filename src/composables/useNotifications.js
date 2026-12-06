import { inject, reactive } from 'vue'
import { createId } from '@/utils/id'

export const NOTIFIER_KEY = Symbol('notifier')

export function createNotifier() {
  const items = reactive([])

  function dismiss(id) {
    const index = items.findIndex((item) => item.id === id)
    if (index !== -1) items.splice(index, 1)
  }

  function notify(message, type = 'info', timeout = 3000) {
    const id = createId()
    items.push({ id, message, type })
    if (timeout > 0) {
      setTimeout(() => dismiss(id), timeout)
    }
    return id
  }

  return { items, notify, dismiss }
}

export function useNotifier() {
  const notifier = inject(NOTIFIER_KEY)
  if (!notifier) {
    throw new Error('useNotifier() вызван вне компонента, которому предоставлен notifier')
  }
  return notifier
}
