
import { LENGTH_CONSTANT } from '@/shared/constants/length_constant'
import Button from '@/shared/ui/button/Button'
import FormikFormInput from '@/shared/ui/form/FormikFormInput'
import FormikFormSelect from '@/shared/ui/form/FormikFormSelect'
import { useFormikContext } from 'formik'
import type { FormValues } from '../../../types/masterLocation.type'
import FormikFormTextarea from '@/shared/ui/form/FormikFormTextarea'

interface GeneralOfficeInformationProps {
  onNext?: () => void
}


const GeneralOfficeInformation = ({
  onNext,
}: GeneralOfficeInformationProps) => {
  const { isValid, isSubmitting } = useFormikContext<FormValues>()

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-[24px] font-semibold text-black">
          General Office Information
        </h2>
      </div>

      {/* Tax ID & Phone */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <FormikFormInput
          name="taxId"
          label="Tax ID"
          trim
          maxLength={LENGTH_CONSTANT.LIMIT.MAX_NAME}
          className="h-[33px] rounded-3xl"
          placeholder="Enter"
        />

        <FormikFormInput
          name="phoneNumber"
          label="Phone Number"
          trim
          filterType="number"
          maxLength={LENGTH_CONSTANT.LIMIT.PHONE}
          className="h-[33px] rounded-3xl"
          placeholder="Enter"
        />
      </div>

      {/* Ext & Time Zone */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <FormikFormInput
          name="extension"
          label="Ext."
          trim
          filterType="number"
          maxLength={10}
          className="h-[33px] rounded-3xl"
          placeholder="Enter"
        />

        <FormikFormSelect
          name="timeZone"
          label="Time Zone"
          className="h-[33px] rounded-3xl"
          placeholder="Select"
          options={[
            { label: 'EST', value: 'EST' },
            { label: 'CST', value: 'CST' },
            { label: 'MST', value: 'MST' },
            { label: 'PST', value: 'PST' },
          ]}
        />
      </div>

      {/* Start & End Time */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <FormikFormSelect
          name="startTime"
          label="Start Time"
          className="h-[33px] rounded-3xl"
          placeholder="Select"
          options={[
            { label: '08:00 AM', value: '08:00 AM' },
            { label: '09:00 AM', value: '09:00 AM' },
            { label: '10:00 AM', value: '10:00 AM' },
          ]}
        />

        <FormikFormSelect
          name="endTime"
          label="End Time"
          className="h-[33px] rounded-3xl w-full"
          placeholder="Select"
          options={[
            { label: '05:00 PM', value: '05:00 PM' },
            { label: '06:00 PM', value: '06:00 PM' },
            { label: '07:00 PM', value: '07:00 PM' },
          ]}
        />
      </div>

      {/* Location */}
      <FormikFormInput
        name="location"
        label="Location"
        trimStart
        maxLength={LENGTH_CONSTANT.LIMIT.MAX_ADDRESS}
        className="h-[33px] rounded-3xl"
        placeholder="Enter"
      />

      {/* Description */}
      <FormikFormInput
        name="description"
        label="Description"
        trimStart
        maxLength={LENGTH_CONSTANT.LIMIT.DESCRIPTION}
        className="rounded-xl"
        placeholder="Enter"

      />

      <FormikFormTextarea
        name="description"
        label="Description"
        trimStart
        maxLength={LENGTH_CONSTANT.LIMIT.DESCRIPTION}
        placeholder="Enter description..."
        rows={5}
      />

      {/* Button */}
      <div className="flex items-center justify-end pt-4">
        <Button
          onClick={onNext}
          disabled={!isValid || isSubmitting}
          type="button"
          btnStyle="Primary"
          className="h-[44px] w-[90px] "
          buttonText="Next"
        />
      </div>
    </div>
  )
}

export default GeneralOfficeInformation