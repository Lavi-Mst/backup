
import { LENGTH_CONSTANT } from '@/shared/constants/length_constant'
import Button from '@/shared/ui/button/Button'
import FormikFormInput from '@/shared/ui/form/FormikFormInput'
import { useFormikContext } from 'formik'
import type { FormValues } from '../../../types/masterLocation.type'
import FormikFormTextarea from '@/shared/ui/form/FormikFormTextarea'
import CustomTimePicker from '@/shared/ui/timePicker/CustomTimePicker'
import PageHeader from '@/shared/components/pageHeader/PageHeader'

interface GeneralOfficeInformationProps {
  onNext?: () => void
}

const GeneralOfficeInformation = ({
  onNext,
}: GeneralOfficeInformationProps) => {
  const { isValid, isSubmitting } = useFormikContext<FormValues>()

  return (
    <div className="space-y-5 md:px-14">
      <div className='flex gap-2 items-center'>
        <PageHeader
        title='General Office Information'
        tooltipText=''
        />
       
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <FormikFormInput
          name="taxId"
          label="Tax ID"
          toolTip={"sadwdw"}
          Required
          trim
          maxLength={LENGTH_CONSTANT.LIMIT.MAX_NAME}
          className="h-8 !rounded-3xl"
          placeholder="Enter"
        />

        <FormikFormInput
          name="phoneNo"
          label="Phone Number"
          trim
          filterType="number"
          maxLength={LENGTH_CONSTANT.LIMIT.PHONE}
          className="h-8 !rounded-3xl"
          placeholder="Enter"
        />
        <FormikFormInput
          name="ext"
          label="Ext."
          trim
          filterType="number"
          maxLength={10}
          className="h-8 w-full !rounded-3xl"
          placeholder="Enter"
        />
      </div>


      {/* Start & End Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <CustomTimePicker
            name="startTime"
            label="Start Time"
            className="h-8"
            placeholder="Select Time"
          
        />
        <CustomTimePicker
          name="endTime"
          label="End Time"
          className="h-[33px]"
        />
      </div>

      {/* Description */}

      <FormikFormTextarea
        name="description"
        label="Description"
        trimStart
        maxLength={LENGTH_CONSTANT.LIMIT.DESCRIPTION}
        placeholder="Enter description..."
        rows={3}
      />

      {/* Button */}
      <div className="flex items-center justify-end pt-4">
        <Button
          onClick={onNext}
          disabled={!isValid && isSubmitting}
          type="button"
          btnStyle="Primary"
          className="h-12 w-28 !rounded-3xl"
          buttonText="Next"
        />
      </div>
    </div>
  )
}

export default GeneralOfficeInformation