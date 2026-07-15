import { useFormikContext } from 'formik'
import type { FormValues, GeneralOfficeInformationProps } from '../types/location.type'
import { LOCATION_FIELDS } from '../constants/fields.constant'
import {
  Button,
  CustomTimePicker,
  FormikFormInput,
  FormikFormTextarea,
  LENGTH_CONSTANT,
  PageHeader,
} from '@/shared'

const GeneralOfficeInformation = ({ onNext }: GeneralOfficeInformationProps) => {
  const { isValid, isSubmitting } = useFormikContext<FormValues>()

  return (
    <div className="space-y-5 md:px-14">
      <div className="hidden gap-2 items-center md:flex">
        <PageHeader title="General Office Information" className="text-2xl" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3 gap-5">
        <FormikFormInput
          name={LOCATION_FIELDS.TAX_ID.name}
          label={LOCATION_FIELDS.TAX_ID.label}
          toolTip={'#(Professional)'}
          filterType="number"
          Required={LOCATION_FIELDS.TAX_ID.required}
          trim
          maxLength={LENGTH_CONSTANT.LIMIT.TAX_ID}
          className="h-8 !rounded-3xl"
          placeholder="Tax ID"
        />
        <FormikFormInput
          name={LOCATION_FIELDS.PHONE.name}
          label={LOCATION_FIELDS.PHONE.label}
          trim
          Required={LOCATION_FIELDS.PHONE.required}
          filterType="number"
          maxLength={LENGTH_CONSTANT.LIMIT.PHONE}
          className="h-8 !rounded-3xl"
          placeholder={`Enter ${LOCATION_FIELDS.PHONE.label}`}
        />
        <FormikFormInput
          name={LOCATION_FIELDS.EXT.name}
          label={LOCATION_FIELDS.EXT.label}
          trim
          filterType="number"
          maxLength={LENGTH_CONSTANT.LIMIT.EXT}
          className="h-8 w-full !rounded-3xl"
          placeholder={`Enter ${LOCATION_FIELDS.EXT.label}`}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-5">
        <CustomTimePicker
          name={LOCATION_FIELDS.START_TIME.name}
          label={LOCATION_FIELDS.START_TIME.label}
          className="h-8"
          placeholder={`Select ${LOCATION_FIELDS.START_TIME.label}`}
        />
        <CustomTimePicker
          name={LOCATION_FIELDS.END_TIME.name}
          label={LOCATION_FIELDS.END_TIME.label}
          placeholder={`Select ${LOCATION_FIELDS.END_TIME.label}`}
          className="h-8"
        />
      </div>
      <FormikFormInput
        name={LOCATION_FIELDS.NAME.name}
        label={LOCATION_FIELDS.NAME.label}
        toolTip={'(Used for internal purposes only.Will not be displayed on claim)'}
        maxLength={LENGTH_CONSTANT.LIMIT.MAX_ADDRESS}
        trimStart
        Required={LOCATION_FIELDS.NAME.required}
        className="h-8 w-full !rounded-3xl"
        placeholder={`Enter ${LOCATION_FIELDS.NAME.label}`}
      />
      <FormikFormTextarea
        name={LOCATION_FIELDS.DESCRIPTION.name}
        label={LOCATION_FIELDS.DESCRIPTION.label}
        trimStart
        maxLength={LENGTH_CONSTANT.LIMIT.DESCRIPTION}
        placeholder={`Enter ${LOCATION_FIELDS.DESCRIPTION.label}...`}
        rows={3}
      />
      <div className="flex items-center justify-end pt-4">
        <Button
          onClick={onNext}
          disabled={!isValid && isSubmitting}
          type="button"
          btnStyle="Primary"
          radius="pill"
          buttonText="Next"
          className="w-1/2 md:w-auto"
        />
      </div>
    </div>
  )
}

export default GeneralOfficeInformation
