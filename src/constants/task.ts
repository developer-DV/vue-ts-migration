export const TASK_STATUSES = ['todo', 'in_progress', 'done'] as const

export const STATUS_LABELS = {
  todo: 'К выполнению',
  in_progress: 'В работе',
  done: 'Готово',
}

export const TASK_PRIORITIES = ['low', 'medium', 'high'] as const

export const PRIORITY_LABELS = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
}

export const PRIORITY_WEIGHT = {
  low: 1,
  medium: 2,
  high: 3,
}

export const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Сначала новые' },
  { value: 'dueDate', label: 'По сроку' },
  { value: 'priority', label: 'По приоритету' },
  { value: 'title', label: 'По названию' },
]

// Поля, изменение которых попадает в историю как событие "edited"
export const EDITABLE_FIELDS = ['title', 'description', 'tags', 'dueDate'] as const

export const FIELD_LABELS = {
  title: 'название',
  description: 'описание',
  tags: 'теги',
  dueDate: 'срок',
}

export const MAX_TITLE_LENGTH = 80
export const MAX_TAGS = 5
