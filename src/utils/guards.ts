import type { Task } from '@/types'
import { TaskListSchema } from '@/schemas/task'

// Данные из localStorage могли быть изменены вручную или остаться от старой версии,
// поэтому перед использованием проверяем их форму.
export function isTaskList(value: unknown): value is Task[] {
  return TaskListSchema.safeParse(value).success
}
