import { TASK_STATUSES } from '@/constants/task'

export function groupByStatus(tasks) {
  const groups = Object.fromEntries(TASK_STATUSES.map((status) => [status, []]))
  for (const task of tasks) {
    groups[task.status].push(task)
  }
  return groups
}

export function getAdjacentStatus(status, direction) {
  const index = TASK_STATUSES.indexOf(status)
  return TASK_STATUSES[index + direction] ?? null
}
