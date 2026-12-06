import { FIELD_LABELS, PRIORITY_LABELS, STATUS_LABELS } from '@/constants/task'

export function describeHistoryEntry(entry, getUserName) {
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
      return 'Неизвестное событие'
  }
}
