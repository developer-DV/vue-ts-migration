import type { Task } from '@/types'
import { shiftDays, toISODate, toISODateTime } from './date'
import { createId } from './id'

// Поля задачи, которые задаются в демо-данных. Остальные заполняются в makeTask.
type SeedTaskInput = Pick<Task, 'title' | 'status' | 'priority'> &
  Partial<Pick<Task, 'description' | 'tags' | 'assigneeId'>> & {
    daysAgo: number
    dueInDays?: number | null
  }

function makeTask({ daysAgo, dueInDays = null, ...fields }: SeedTaskInput): Task {
  const createdAt = toISODateTime(shiftDays(-daysAgo))
  const task: Task = {
    id: createId(),
    description: '',
    tags: [],
    assigneeId: null,
    comments: [],
    ...fields,
    dueDate: dueInDays === null ? null : toISODate(shiftDays(dueInDays)),
    createdAt,
    updatedAt: createdAt,
    history: [{ type: 'created', at: createdAt }],
  }
  return task
}

export function createSeedTasks(): Task[] {
  return [
    makeTask({
      title: 'Настроить CI для проекта',
      description: 'Линтер, сборка и тесты на каждый pull request.',
      status: 'todo',
      priority: 'high',
      tags: ['devops'],
      assigneeId: 1,
      daysAgo: 1,
      dueInDays: 3,
    }),
    makeTask({
      title: 'Сверстать страницу профиля',
      description: 'Аватар, контакты, список последних задач пользователя.',
      status: 'in_progress',
      priority: 'medium',
      tags: ['frontend', 'ui'],
      assigneeId: 2,
      daysAgo: 4,
      dueInDays: 2,
    }),
    makeTask({
      title: 'Исправить баг с пагинацией',
      description: 'При переходе на последнюю страницу список пустой.',
      status: 'todo',
      priority: 'high',
      tags: ['bug', 'frontend'],
      assigneeId: 3,
      daysAgo: 6,
      dueInDays: -1,
    }),
    makeTask({
      title: 'Написать документацию по API',
      status: 'todo',
      priority: 'low',
      tags: ['docs'],
      daysAgo: 2,
    }),
    makeTask({
      title: 'Добавить тёмную тему',
      description: 'Переключатель в шапке, сохранение выбора.',
      status: 'in_progress',
      priority: 'low',
      tags: ['ui'],
      assigneeId: 1,
      daysAgo: 3,
      dueInDays: 7,
    }),
    makeTask({
      title: 'Оптимизировать загрузку изображений',
      description: 'Lazy loading и современные форматы.',
      status: 'done',
      priority: 'medium',
      tags: ['performance'],
      assigneeId: 4,
      daysAgo: 10,
      dueInDays: -3,
    }),
    makeTask({
      title: 'Провести код-ревью модуля оплаты',
      status: 'done',
      priority: 'high',
      tags: ['review'],
      assigneeId: 2,
      daysAgo: 8,
    }),
  ]
}
