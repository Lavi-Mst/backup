export type BaseDropdownProps<T extends Record<string, unknown>> = {
  options: T[]

  label?: string
  placeholder?: string
  error?: string
  Required?:boolean

  labelKey?: Extract<keyof T, string>
  valueKey?: Extract<keyof T, string>

  isSearchable?: boolean
  searchValue?: string
  onSearch?: (value: string) => void

  disabled?: boolean
  className?: string
}

export type SingleDropdownProps<T extends Record<string, unknown>> =
  BaseDropdownProps<T> & {
    isMulti?: false
    value: T | null
    onChange: (value: T | null) => void
  }

export type MultiDropdownProps<T extends Record<string, unknown>> =
  BaseDropdownProps<T> & {
    isMulti: true
    value: T[]
    onChange: (value: T[]) => void
  }

export type DropdownProps<T extends Record<string, unknown>> =
  | SingleDropdownProps<T>
  | MultiDropdownProps<T>
