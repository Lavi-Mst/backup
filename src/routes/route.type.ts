import type { ReactNode } from 'react'

export type AppRouteT = {
  path: string
  element: ReactNode
  isPrivate?: boolean
  permissions?: readonly string[]
}
