type ScopedEntity = {
  id: string
  softwareId?: string
}

export function formatScopedDisplayId(prefix: string, index: number): string {
  return `${prefix}${String(index).padStart(4, '0')}`
}

export function getScopedDisplayId<T extends ScopedEntity>(
  items: T[],
  id: string | undefined,
  prefix: string
): string {
  if (!id) return '-'
  const index = items.findIndex(item => item.id === id)
  if (index === -1) return id
  return formatScopedDisplayId(prefix, index)
}
