import { MAX_TAGS, MAX_TITLE_LENGTH } from '@/constants/task'
import { todayISO } from './date'

export function validateTask(draft, options = {}) {
  const { allowPastDueDate = false } = options
  const errors = {}

  const title = draft.title.trim()
  if (!title) {
    errors.title = 'Введите название задачи'
  } else if (title.length > MAX_TITLE_LENGTH) {
    errors.title = `Название не длиннее ${MAX_TITLE_LENGTH} символов`
  }

  if (draft.dueDate && !allowPastDueDate && draft.dueDate < todayISO()) {
    errors.dueDate = 'Срок не может быть в прошлом'
  }

  if (draft.tags.length > MAX_TAGS) {
    errors.tags = `Не больше ${MAX_TAGS} тегов`
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}
