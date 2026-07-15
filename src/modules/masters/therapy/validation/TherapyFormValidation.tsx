import { useExistingFieldValidation } from '@/shared'
import type { FormValues } from '../types/therapy.type'
import { THERAPY_FIELDS } from '../constants/fields.constant'

interface Props {
  step: number
  initialValues: FormValues
  isEdit: boolean
  values: FormValues
}

const TherapyFormValidation = ({ step, initialValues, isEdit, values }: Props) => {
  useExistingFieldValidation<FormValues>({
    enabled: step === 0,
    module: 'Therapy',
    field: THERAPY_FIELDS.NAME.name,
    formikField: THERAPY_FIELDS.NAME.name,
    value: values?.[THERAPY_FIELDS.NAME.name],
    initialValue: initialValues?.[THERAPY_FIELDS.NAME.name],
    isEdit,
    label: THERAPY_FIELDS.NAME.label,
  })

  return null
}

export default TherapyFormValidation
