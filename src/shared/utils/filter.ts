export const getBooleanFilterValue = (
  filters: string[] = [],
  trueFilter: string,
  falseFilter: string,
): boolean | undefined => {
  if (filters.includes(trueFilter)) return true
  if (filters.includes(falseFilter)) return false
  return undefined
}
