import type { ISODate, ISODateTime, Task } from "@/types"

// формат YYYY-MM-DD гарантирован: строка собрана вручную с padStart
export function toISODate(date: Date): ISODate {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}` as ISODate
}

export function todayISO(): ISODate {
  return toISODate(new Date())
}

// toISOString всегда возвращает ISO 8601 в UTC
export function toISODateTime(date: Date): ISODateTime {
  return date.toISOString() as ISODateTime
}

export function shiftDays(days: number, from = new Date()): Date {
  const date = new Date(from)
  date.setDate(date.getDate() + days)
  return date
}

// 'YYYY-MM-DD' парсим вручную, иначе new Date() воспримет строку как UTC
function parseDate(value: ISODate | ISODateTime): Date {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split('-').map(Number)
    if (year !== undefined && month !== undefined && day !== undefined) {
      return new Date(year, month - 1, day)
    }
  }
  return new Date(value)
}

export function formatDate(value: ISODate | null): string {
  if (!value) return '—'
  return parseDate(value).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatDateTime(value: ISODateTime): string {
  return parseDate(value).toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function isOverdue(task: Pick<Task, "status" | "dueDate">): boolean {
  return task.status !== 'done' && task.dueDate !== null && task.dueDate < todayISO()
}
