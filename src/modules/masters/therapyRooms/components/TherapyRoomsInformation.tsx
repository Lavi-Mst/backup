import { useFormikContext } from 'formik'
import type { TherapyInformationProps, TherapyRoomsI } from '../types/therapyRooms.type'
import { THERAPY_ROOM_FIELDS } from '../constants/fields.constant'
import {
  Button,
  CustomCheckbox,
  FormikFormInput,
  FormikFormTextarea,
  LENGTH_CONSTANT,
  PageHeader,
} from '@/shared'

const TherapyRoomsInformation = ({ onNext }: TherapyInformationProps) => {
  const { isValid, isSubmitting, setFieldValue, values } =
    useFormikContext<TherapyRoomsI>()

  return (
    <div className="space-y-5 md:px-14">
      <div className="hidden gap-2 items-center md:flex">
        <PageHeader title="Therapy Room Information" className="text-2xl" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Therapy Name */}
        <FormikFormInput
          name={THERAPY_ROOM_FIELDS.NAME.name}
          label={THERAPY_ROOM_FIELDS.NAME.label}
          Required={THERAPY_ROOM_FIELDS.NAME.required}
          className="h-8 !rounded-full"
          placeholder={`Enter ${THERAPY_ROOM_FIELDS.NAME.name}`}
        />

        <FormikFormInput
          name={THERAPY_ROOM_FIELDS.CAPACITY.name}
          label={THERAPY_ROOM_FIELDS.CAPACITY.label}
          Required={THERAPY_ROOM_FIELDS.CAPACITY.required}
          className="h-8 !rounded-full"
          placeholder={`Enter ${THERAPY_ROOM_FIELDS.CAPACITY.name}`}
        />

        {/* Description */}
        <div className="md:col-span-2">
          <FormikFormTextarea
            name={THERAPY_ROOM_FIELDS.DESCRIPTION.name}
            label={THERAPY_ROOM_FIELDS.DESCRIPTION.label}
            trimStart
            Required={THERAPY_ROOM_FIELDS.DESCRIPTION.required}
            maxLength={LENGTH_CONSTANT.LIMIT.DESCRIPTION}
            placeholder={`Enter ${THERAPY_ROOM_FIELDS.DESCRIPTION.name}`}
            rows={3}
          />
        </div>
        <CustomCheckbox
          checked={values.isActive}
          label={THERAPY_ROOM_FIELDS.IS_ACTIVE.label}
          onChange={(checked) =>
            setFieldValue(THERAPY_ROOM_FIELDS.IS_ACTIVE.name, checked)
          }
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button
          onClick={onNext}
          type="submit"
          btnStyle="Primary"
          className="h-12 w-28 !rounded-3xl"
          buttonText={THERAPY_ROOM_FIELDS.BTN_TEXT.ADD}
          disabled={!isValid || isSubmitting}
        />
      </div>
    </div>
  )
}

export default TherapyRoomsInformation
