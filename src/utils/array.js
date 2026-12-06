export function countBy(items, getKey) {
  const result = {}
  for (const item of items) {
    const key = getKey(item)
    result[key] = (result[key] ?? 0) + 1
  }
  return result
}

export function uniqueSorted(items) {
  return [...new Set(items)].sort((a, b) => String(a).localeCompare(String(b), 'ru'))
}

export function isShallowEqual(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, index) => item === b[index])
  }
  return a === b
}
