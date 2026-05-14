import { useMemo } from 'react'
import { useAppSelector } from './hook'
import type { ActionType, ModuleType, ScreenType } from '../constants/permission.constant'
import type {
  ActionPermissionI,
  ModulePermissionI,
  ScreenPermissionI,
} from '../types/globalAuth.type'

export const usePermission = () => {
  const permissions = useAppSelector((state) => state.auth?.data?.role?.permissions)
  console.log('per', permissions)

  // normalize → O(1) lookup
  const permissionMap = useMemo(() => {
    const map = new Map<string, string[]>()

    permissions?.forEach((module: ModulePermissionI) => {
      module.screens?.forEach((screen: ScreenPermissionI) => {
        const key = `${module.moduleName}:${screen.screenName}`

        const actions = screen.actions.map((a: ActionPermissionI) =>
          typeof a === 'string' ? a : a.actionName,
        )

        map.set(key, actions)
      })
    })

    return map
  }, [permissions])

  const hasModuleAccess = (module: ModuleType) => {
    return permissions?.some((m: ModulePermissionI) => m.moduleName === module)
  }

  const hasScreenAccess = (module: ModuleType, screen: ScreenType) => {
    return permissionMap.has(`${module}:${screen}`)
  }

  const hasActionAccess = (
    module: ModuleType,
    screen: ScreenType,
    action: ActionType,
  ) => {
    const actions = permissionMap.get(`${module}:${screen}`) || []
    return actions.includes(action)
  }

  return {
    hasModuleAccess,
    hasScreenAccess,
    hasActionAccess,
  }
}
