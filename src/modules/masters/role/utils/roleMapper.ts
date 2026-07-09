import { ROLE_FIELDS } from '../constants/fields.constant'
import type { RolesI } from '../types/role.type'

export const mapApiToForm = (data: RolesI, currentValues?: RolesI): RolesI => ({
  [ROLE_FIELDS.DESCRIPTION.name]:
    data?.[ROLE_FIELDS.DESCRIPTION.name] ??
    currentValues?.[ROLE_FIELDS.DESCRIPTION.name] ??
    '',
  [ROLE_FIELDS.NAME.name]:
    data?.[ROLE_FIELDS.NAME.name] ?? currentValues?.[ROLE_FIELDS.NAME.name] ?? '',
  [ROLE_FIELDS.IS_ACTIVE.name]:
    data?.[ROLE_FIELDS.IS_ACTIVE.name] ?? currentValues?.[ROLE_FIELDS.IS_ACTIVE.name],
  [ROLE_FIELDS.ACTIONS.name]:
    data[ROLE_FIELDS.ACTIONS.nameRes]?.map((item) => item.action.id) ??
    data[ROLE_FIELDS.ACTIONS.name] ??
    currentValues?.[ROLE_FIELDS.ACTIONS.name] ??
    [],
})
