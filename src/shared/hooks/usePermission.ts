import { useMemo } from 'react'
import { useAppSelector } from './hook'
import type {
  ActionPermissionI,
  ModulePermissionI,
  ScreenPermissionI,
} from '../types/globalAuth.type'
import type { ModuleType, ScreenType, ActionType } from '../constants/permissions'

type PermissionMap = Map<string, Map<string, Set<string>>>

const normalize = (value: string) => value.trim().toLowerCase()

const usePermission = () => {
  const permissions = useAppSelector((state) => state.auth?.data?.role?.permissions)

  const permissionMap = useMemo<PermissionMap>(() => {
    const moduleMap: PermissionMap = new Map()

    permissions?.forEach((module: ModulePermissionI) => {
      const screenMap = new Map<string, Set<string>>()

      module.screens?.forEach((screen: ScreenPermissionI) => {
        const actionSet = new Set<string>(
          screen.actions.map((action: ActionPermissionI) =>
            normalize(typeof action === 'string' ? action : action.actionName),
          ),
        )

        screenMap.set(normalize(screen.screenName), actionSet)
      })

      moduleMap.set(normalize(module.moduleName), screenMap)
    })

    return moduleMap
  }, [permissions])

  const hasModuleAccess = (module: ModuleType) => {
    return permissionMap.has(normalize(module))
  }

  const hasScreenAccess = (module: ModuleType, screen: ScreenType) => {
    return permissionMap.get(normalize(module))?.has(normalize(screen)) ?? false
  }

  const hasActionAccess = (
    module: ModuleType,
    screen: ScreenType,
    action: ActionType,
  ) => {
    return (
      permissionMap
        .get(normalize(module))
        ?.get(normalize(screen))
        ?.has(normalize(action)) ?? false
    )
  }

  return {
    hasModuleAccess,
    hasScreenAccess,
    hasActionAccess,
  }
}

export default usePermission
