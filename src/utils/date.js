export function toISODate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function todayISO() {
  return toISODate(new Date())
}

export function shiftDays(days, from = new Date()) {
  const date = new Date(from)
  date.setDate(date.getDate() + days)
  return date
}

// 'YYYY-MM-DD' парсим вручную, иначе new Date() воспримет строку как UTC
function parseDate(value) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split('-').map(Number)
    return new Date(year, month - 1, day)
  }
  return new Date(value)
}

export function formatDate(value) {
  if (!value) return '—'
  return parseDate(value).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatDateTime(value) {
  return parseDate(value).toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function isOverdue(task) {
  return task.status !== 'done' && task.dueDate !== null && task.dueDate < todayISO()
}
