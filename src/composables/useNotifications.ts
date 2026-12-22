import { inject, reactive, type InjectionKey } from 'vue'
import { createId } from '@/utils/id'

type Notifier = ReturnType<typeof createNotifier>
type NotificationType = 'info' | 'success' | 'error'

export interface Notification {
  id: string
  message: string
  type: NotificationType
}

export const NOTIFIER_KEY: InjectionKey<Notifier> = Symbol('notifier')

export function createNotifier() {
  const items = reactive<Notification[]>([])

  function dismiss(id: string): void {
    const index = items.findIndex((item) => item.id === id)
    if (index !== -1) items.splice(index, 1)
  }

  function notify(message: string, type: NotificationType = 'info', timeout = 3000): string {
    const id = createId()
    items.push({ id, message, type })
    if (timeout > 0) {
      setTimeout(() => dismiss(id), timeout)
    }
    return id
  }

  return { items, notify, dismiss }
}

export function useNotifier(): Notifier {
  const notifier = inject(NOTIFIER_KEY)
  if (!notifier) {
    throw new Error('useNotifier() вызван вне компонента, которому предоставлен notifier')
  }
  return notifier
}
