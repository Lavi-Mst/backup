type AnyObject = Record<string, unknown>

export const cleanPayload = <T extends AnyObject>(obj: T): T => {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => {
      if (typeof value === 'string') {
        const trimmedValue = value.trim()

        return [key, trimmedValue === '' ? undefined : trimmedValue]
      }

      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        return [key, cleanPayload(value as AnyObject)]
      }

      return [key, value]
    }),
  ) as T
}


export const buildQueryParams = <T extends object>(
  params: T
): string => {
  const searchParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (
      value !== undefined &&
      value !== null &&
      value !== ''
    ) {
      searchParams.append(key, String(value))
    }
  })

  return searchParams.toString()
}