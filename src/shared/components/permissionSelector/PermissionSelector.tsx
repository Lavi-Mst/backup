import Button from '@/shared/ui/button/Button'
import { ChevronDown, ChevronUp } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import PermissionNode from './PermissionNode'
import { useOpen } from '@/shared/hooks/useOpen'
import { clsx } from 'clsx'
import type {
  PermissionsSelectorPropsI,
  RoleFormValuesI,
} from '@/shared/types/permissionSelector.type'
import { crossCircle, infoCircle } from '@/assets'
import type { ActionType } from '@/modules/masters/masterRole/types/role.type'

const PermissionsSelector: React.FC<PermissionsSelectorPropsI> = ({
  isEdit = false,
  title,
  error,
  onChange,
  roleData,
  allPermissionList,
}) => {
  const hasError = Boolean(error)
  const [values, setValues] = useState<RoleFormValuesI>({
    actions: [],
  })
  const [openModules, setOpenModules] = useState<string[]>([])
  const [openScreens, setOpenScreens] = useState<string[]>([])
  const { isOpen: isOpenPermission, toggle: togglePermission } = useOpen()
  const hasPermissions = allPermissionList?.length > 0

  useEffect(() => {
    if (!roleData) return
    const actionIds = roleData?.actions?.map((item: ActionType) => item?.action?.id) || []
    setValues({
      actions: actionIds,
    })
  }, [roleData])

  useEffect(() => {
    if (!isEdit) return
    togglePermission()
    setOpenModules(allPermissionList.map((module) => module.id))
    setOpenScreens(
      allPermissionList.flatMap((module) =>
        module.screens.map((screen) => `${module.id}|${screen.id}`),
      ),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEdit, allPermissionList])

  const updateActions = (newActions: string[]) => {
    const uniqueActions = [...new Set(newActions)]
    setValues({
      actions: uniqueActions,
    })
    onChange?.(uniqueActions)
  }

  const toggleExpand = (
    stateSetter: React.Dispatch<React.SetStateAction<string[]>>,
    id: string,
  ) => {
    stateSetter((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const togglePermissions = (checked: boolean, ids: string[]) => {
    if (checked) {
      updateActions([...values.actions, ...ids])
    } else {
      updateActions(values.actions.filter((id) => !ids.includes(id)))
    }
  }
  return (
    <div className="flex flex-col ">
      <span className={clsx('text-sm ')}>
        {title}
        <span className="text-red-500 text-[12px] font-bold ml-1">*</span>
      </span>
      <Button
        type="button"
        buttonText="Select Permission"
        onClick={() => togglePermission()}
        className={clsx(
          'flex justify-between items-center border px-4 py-0 cursor-pointer text-gray-300 text-sm font-semibold max-h-[33px] rounded-full',

          hasError ? 'border-red-500' : 'border-gray-300',
        )}
        icon={
          isOpenPermission && openModules ? (
            <ChevronUp size={18} />
          ) : (
            <ChevronDown size={18} />
          )
        }
        iconPosition="right"
        btnStyle="Filter"
      />
      {hasError && (
        <span className="flex items-center gap-1 text-xs text-red-500">
          <span className="text-sm">
            <img
              src={error?.includes('required') ? infoCircle : crossCircle}
              alt="error"
              className="w-3 h-3"
            />
          </span>
          {error}
        </span>
      )}
      {isOpenPermission && (
        <>
          <div
            className={clsx(
              'rounded-xl p-2 flex flex-col gap-2 mt-2',
              hasPermissions && 'border ',
            )}
          >
            {allPermissionList?.map((module) => {
              const moduleKey = module.id
              const moduleActionIds = module.screens.flatMap((screen) =>
                screen.actions.map((action) => action.id),
              )
              const moduleChecked = moduleActionIds.some((id) =>
                values.actions.includes(id),
              )
              return (
                <PermissionNode
                  key={moduleKey}
                  id={moduleKey}
                  label={module.name}
                  checked={moduleChecked}
                  expanded={openModules.includes(moduleKey)}
                  hasChildren={true}
                  onToggle={() => toggleExpand(setOpenModules, moduleKey)}
                  onCheck={(checked) => togglePermissions(checked, moduleActionIds)}
                >
                  <div
                    className={clsx(
                      'rounded-xl p-2 flex flex-col gap-2',
                      module.screens?.length > 0 && 'border border-gray-200 ',
                    )}
                  >
                    {module.screens.map((screen) => {
                      const screenKey = screen?.id
                      const screenActionIds = screen.actions.map((action) => action.id)
                      const screenChecked = screenActionIds.some((id) =>
                        values.actions.includes(id),
                      )
                      return (
                        <PermissionNode
                          key={screenKey}
                          id={screenKey}
                          label={screen.name}
                          checked={screenChecked}
                          expanded={openScreens.includes(screenKey)}
                          hasChildren={true}
                          onToggle={() => toggleExpand(setOpenScreens, screenKey)}
                          onCheck={(checked) =>
                            togglePermissions(checked, screenActionIds)
                          }
                        >
                          <div
                            className={clsx(
                              'rounded-xl p-2 flex flex-col gap-2',
                              screen.actions?.length > 0 && 'border border-gray-200 ',
                            )}
                          >
                            {screen.actions.map((action) => {
                              const actionKey = action?.id

                              return (
                                <PermissionNode
                                  key={actionKey}
                                  id={actionKey}
                                  label={action.name}
                                  checked={values.actions.includes(action.id)}
                                  onCheck={(checked) =>
                                    togglePermissions(
                                      checked,
                                      action.id ? [action.id] : [],
                                    )
                                  }
                                />
                              )
                            })}
                          </div>
                        </PermissionNode>
                      )
                    })}
                  </div>
                </PermissionNode>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
export default PermissionsSelector
