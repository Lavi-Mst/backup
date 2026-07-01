interface CardField {
  label?: string
  value?: React.ReactNode
  icon?: React.ReactNode
  className?: string
}

interface CardAction {
  icon: string | React.ReactNode
  onClick: () => void
  className?: string
}

export interface InfoCardPropsI {
  title: string
  logo?: React.ReactNode
  subtitle?: React.ReactNode
  description?: React.ReactNode
  showDescription?: boolean
  fields?: CardField[]
  actions?: CardAction[]
  footer?: React.ReactNode
  className?: string
}

export interface BoxPropsI<T> {
  data: T[]
  renderCard: (item: T) => React.ReactNode
}
