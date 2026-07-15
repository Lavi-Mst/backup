import { useExistingFieldValidation } from '@/shared'
import { THERAPY_ROOM_FIELDS } from '../constants/fields.constant'
import type { TherapyRoomsI } from '../types/therapyRooms.type'

interface Props {
  step: number
  initialValues: TherapyRoomsI
  isEdit: boolean
  values: TherapyRoomsI
}

const TherapyRoomsFormValidation = ({ step, initialValues, isEdit, values }: Props) => {
  useExistingFieldValidation<TherapyRoomsI>({
    enabled: step === 0,
    module: 'Therapy Rooms',
    field: THERAPY_ROOM_FIELDS.NAME.name,
    formikField: THERAPY_ROOM_FIELDS.NAME.name,
    value: values?.[THERAPY_ROOM_FIELDS.NAME.name],
    initialValue: initialValues?.[THERAPY_ROOM_FIELDS.NAME.name],
    isEdit,
    label: THERAPY_ROOM_FIELDS.NAME.label,
  })

  return null
}

export default TherapyRoomsFormValidation
