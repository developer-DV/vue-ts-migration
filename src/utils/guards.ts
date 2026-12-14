import { TASK_PRIORITIES, TASK_STATUSES } from '@/constants/task'
import type { Task, TaskPriority, TaskStatus } from '@/types'
import { isUnknownArray } from './array'

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isOneOf<T>(allowed: readonly T[], value: unknown): value is T {
  const values: readonly unknown[] = allowed
  return values.includes(value)
}

function isTaskStatus(value: unknown): value is TaskStatus {
  return isOneOf(TASK_STATUSES, value)
}

function isTaskPriority(value: unknown): value is TaskPriority {
  return isOneOf(TASK_PRIORITIES, value)
}

function isStringArray(value: unknown): value is string[] {
  return isUnknownArray(value) && value.every(tag => typeof tag === "string")
}

// Данные из localStorage могли быть изменены вручную или остаться от старой версии,
// поэтому перед использованием проверяем их форму.
export function isTask(value: unknown): value is Task {
  return (
    isObject(value) &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.description === 'string' &&
    isTaskStatus(value.status) &&
    isTaskPriority(value.priority) &&
    isStringArray(value.tags) &&
    (value.assigneeId === null || typeof value.assigneeId === 'number') &&
    (value.dueDate === null || typeof value.dueDate === 'string') &&
    Array.isArray(value.comments) &&
    Array.isArray(value.history) &&
    typeof value.createdAt === "string" &&
    typeof value.updatedAt === "string"
  )
}

export function isTaskList(value: unknown): value is Task[] {
  return isUnknownArray(value) && value.every(isTask)
}
