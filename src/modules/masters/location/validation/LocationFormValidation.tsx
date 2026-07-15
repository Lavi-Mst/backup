import { useExistingFieldValidation } from '@/shared'
import { LOCATION_FIELDS } from '../constants/fields.constant'
import type { FormValues } from '../types/location.type'
import { formatLabel } from '@/shared/utils/conversion'

interface Props {
  step: number
  initialValues: FormValues
  isEdit: boolean
  values: FormValues
}

const LocationFormValidation = ({ step, initialValues, isEdit, values }: Props) => {
  useExistingFieldValidation<FormValues>({
    enabled: step === 0,
    module: 'Location',
    field: LOCATION_FIELDS.NAME.name,
    formikField: LOCATION_FIELDS.NAME.name,
    value: values?.[LOCATION_FIELDS.NAME.name],
    initialValue: initialValues?.[LOCATION_FIELDS.NAME.name],
    isEdit,
    label: LOCATION_FIELDS.NAME.label,
  })

  useExistingFieldValidation<FormValues>({
    enabled: step === 1,
    module: 'Location',
    field: formatLabel(LOCATION_FIELDS.FACILITY_NAME.name),
    formikField: LOCATION_FIELDS.FACILITY_NAME.name,
    value: values?.[LOCATION_FIELDS.FACILITY_NAME.name],
    initialValue: initialValues?.[LOCATION_FIELDS.FACILITY_NAME.name],
    isEdit,
    label: LOCATION_FIELDS.FACILITY_NAME.label,
  })

  return null
}

export default LocationFormValidation
