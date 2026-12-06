import { TASK_PRIORITIES, TASK_STATUSES } from '@/constants/task'

function isObject(value) {
  return typeof value === 'object' && value !== null
}

// Данные из localStorage могли быть изменены вручную или остаться от старой версии,
// поэтому перед использованием проверяем их форму.
export function isTask(value) {
  return (
    isObject(value) &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.description === 'string' &&
    TASK_STATUSES.includes(value.status) &&
    TASK_PRIORITIES.includes(value.priority) &&
    Array.isArray(value.tags) &&
    (value.assigneeId === null || typeof value.assigneeId === 'number') &&
    (value.dueDate === null || typeof value.dueDate === 'string') &&
    Array.isArray(value.comments) &&
    Array.isArray(value.history)
  )
}

export function isTaskList(value) {
  return Array.isArray(value) && value.every(isTask)
}
