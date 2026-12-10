import { TASK_STATUSES } from '@/constants/task'
import type { Task, TaskStatus } from '@/types'

export function groupByStatus(tasks: readonly Task[]): Record<TaskStatus, Task[]> {
  // Безопасно: ключи берутся из TASK_STATUSES, из которого выведен TaskStatus,
  // но Object.fromEntries всегда типизирует ключи как string
  const groups = Object.fromEntries<Task[]>(TASK_STATUSES.map((status) => [status, []])) as Record<TaskStatus, Task[]>
  for (const task of tasks) {
    groups[task.status].push(task)
  }
  return groups
}

export function getAdjacentStatus(status: TaskStatus, direction: 1 | -1): TaskStatus | null {
  const index = TASK_STATUSES.indexOf(status)
  return TASK_STATUSES[index + direction] ?? null
}
