interface ActionButtonI {
  label: string
  onClick?: () => void
  variant?: 'Primary' | 'Secondary'
  disabled?: boolean
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  children?: {
    label: string
    onClick: () => void
  }[]
}

interface FilterOptionI {
  label: string
  value: string
}

export interface BreadcrumbItemI {
  label: string
  href?: string
}

export interface PageHeaderPropsI {
  title: string
  breadcrumbs?: BreadcrumbItemI[]
  titleClassName?: string
  isToolTip?:boolean
  tooltipText?:string

  showSearch?: boolean
  searchValue?: string
  onSearchChange?: (value: string) => void

  showFilter?: boolean
  filterOptions?: FilterOptionI[]
  onApplyFilter?: (selected: string[]) => void

  actions?: ActionButtonI[]
  className?: string
  showBackButton?: boolean
  handleBackButton?: () => void
  selectedFilters?: string[]
}

export interface ActionBtnI {
  actions: ActionButtonI[]
  showSearch: boolean
  fullWidth?: boolean
  showFilter: boolean
  ref: React.RefObject<HTMLDivElement | null>
  handleToggleFilter: () => void
  selectedFilters?: string[]
  showFilterDropdown: boolean
  filterOptions: FilterOptionI[]
  closeFilterDropdown: () => void
  onApplyFilter?: (selected: string[]) => void
}
