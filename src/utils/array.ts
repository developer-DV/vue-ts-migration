export function countBy<T, K extends PropertyKey>(items: T[], getKey: (item: T) => K): Partial<Record<K, number>> {
  const result: Partial<Record<K, number>> = {}
  for (const item of items) {
    const key = getKey(item)
    result[key] = (result[key] ?? 0) + 1
  }
  return result
}

export function uniqueSorted<T extends string>(items: T[]): T[] {
  return [...new Set(items)].sort((a, b) => String(a).localeCompare(String(b), 'ru'))
}

export function isUnknownArray(value: unknown): value is unknown[] {
  return Array.isArray(value)
}

export function isShallowEqual(a: unknown, b: unknown): boolean {
  if (isUnknownArray(a) && isUnknownArray(b)) {
    return a.length === b.length && a.every((item, index) => item === b[index])
  }
  return a === b
}
