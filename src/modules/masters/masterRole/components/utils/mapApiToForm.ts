import { ROLE_FIELDS } from '../../constants/fields.constant'
import type { RolesI } from '../../types/role.type'

export const mapApiToForm = (data: RolesI, currentValues?: RolesI): RolesI => ({
  description: data?.description ?? currentValues?.description ?? '',
  name: data?.name ?? currentValues?.name ?? '',
  isActive: data?.isActive ?? currentValues?.isActive,
  [ROLE_FIELDS.ACTIONS.name]:
    data[ROLE_FIELDS.ACTIONS.nameRes]?.map((item) => item.action.id) ??
    data[ROLE_FIELDS.ACTIONS.name] ??
    currentValues?.[ROLE_FIELDS.ACTIONS.name] ??
    [],
})
