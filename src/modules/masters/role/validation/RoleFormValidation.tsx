import { useExistingFieldValidation } from '@/shared'
import { ROLE_FIELDS } from '../constants/fields.constant'
import type { RolesI } from '../types/role.type'

interface Props {
  step: number
  initialValues: RolesI
  isEdit: boolean
  values: RolesI
}

const RoleFormValidation = ({ step, initialValues, isEdit, values }: Props) => {
  useExistingFieldValidation<RolesI>({
    enabled: step === 0,
    module: 'Role',
    field: ROLE_FIELDS.NAME.name,
    formikField: ROLE_FIELDS.NAME.name,
    value: values?.[ROLE_FIELDS.NAME.name],
    initialValue: initialValues?.[ROLE_FIELDS.NAME.name],
    isEdit,
    label: ROLE_FIELDS.NAME.label,
  })

  return null
}

export default RoleFormValidation
