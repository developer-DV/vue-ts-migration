import { FIELD_LABELS, PRIORITY_LABELS, STATUS_LABELS } from '@/constants/task'
import type { HistoryEntry, Task } from '@/types'

export function describeHistoryEntry(entry: HistoryEntry, getUserName: (id: Task["assigneeId"]) => string): string {
  switch (entry.type) {
    case 'created':
      return 'Задача создана'
    case 'status_changed':
      return `Статус: ${STATUS_LABELS[entry.from]} → ${STATUS_LABELS[entry.to]}`
    case 'priority_changed':
      return `Приоритет: ${PRIORITY_LABELS[entry.from]} → ${PRIORITY_LABELS[entry.to]}`
    case 'assignee_changed':
      return `Исполнитель: ${getUserName(entry.from)} → ${getUserName(entry.to)}`
    case 'edited':
      return `Изменено: ${entry.fields.map((field) => FIELD_LABELS[field]).join(', ')}`
    case 'commented':
      return 'Добавлен комментарий'
    default:
      entry satisfies never
      return 'Неизвестное событие'
  }
}
