export type Option = {
  label: string
  value: string | number
}

export type SelectProps = {
  id?: string
  label?: string
  options: Option[]
  error?: string
  className?: string
} & React.SelectHTMLAttributes<HTMLSelectElement>
