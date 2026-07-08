import { memo } from 'react'
import { useFormikContext } from 'formik'
import type { FormValues, Suggestion } from '../types/location.type'
import { LOCATION_FIELDS } from '../constants/fields.constant'
import {
  Button,
  FormikFormInput,
  FormikFormSelect,
  LENGTH_CONSTANT,
  PageHeader,
  useAppSelector,
} from '@/shared'

type SelectedPlace = {
  item: Suggestion
  type: 'facility' | 'taxonomy'
}

interface FacilityServiceLocationInformationProps {
  onNext: () => void
  onPrev: () => void
  fetchAddressList: Suggestion[]
  showList: boolean
  onSelectPlace: (data: SelectedPlace) => Promise<void>
  setLocationSearchTerm: (arg: string) => void
}

const FacilityServiceLocationInformation = ({
  onNext,
  onPrev,
  fetchAddressList,
  showList,
  onSelectPlace,
  setLocationSearchTerm,
}: FacilityServiceLocationInformationProps) => {
  const { isValid, isSubmitting } = useFormikContext<FormValues>()
  const { state, country, facility } =
    useAppSelector((state) => state?.app?.dropdownList) || {}

  return (
    <div className=" relative space-y-3 md:px-14">
      <div className="flex items-center gap-2">
        <PageHeader
          title=" Facility Service Location Information / Box 32"
          isToolTip={true}
          tooltipText=""
        />
      </div>

      {/* Facility Type + NPI */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <FormikFormSelect
          name={LOCATION_FIELDS.FACILITY_ID.name}
          label={LOCATION_FIELDS.FACILITY_ID.label}
          Required={LOCATION_FIELDS.FACILITY_ID.required}
          placeholder={`Select ${LOCATION_FIELDS.FACILITY_ID.label}`}
          className="h-8 !rounded-full"
          options={
            facility?.map((item: { title: string; id: string; code: string }) => ({
              label: [item.code, item.title?.replace(/\./g, '')]
                .filter(Boolean)
                .join('-'),
              value: item.id,
            })) || []
          }
        />

        <FormikFormInput
          name={LOCATION_FIELDS.FACILITY_NPI_NUMBER.name}
          label={LOCATION_FIELDS.FACILITY_NPI_NUMBER.label}
          trim
          Required={LOCATION_FIELDS.FACILITY_NPI_NUMBER.required}
          filterType="number"
          maxLength={LENGTH_CONSTANT.LIMIT.NPI_NO}
          className="h-8 !rounded-full"
          placeholder={`Enter ${LOCATION_FIELDS.FACILITY_NPI_NUMBER.label}`}
        />
      </div>
      {/* Facility Name */}
      <FormikFormInput
        name={LOCATION_FIELDS.FACILITY_NAME.name}
        label={LOCATION_FIELDS.FACILITY_NAME.label}
        trim
        Required={LOCATION_FIELDS.FACILITY_NAME.required}
        toolTip={'(Name of Business)'}
        maxLength={LENGTH_CONSTANT.LIMIT.FACILITY_NAME}
        className="h-8 !rounded-full"
        placeholder={`Enter ${LOCATION_FIELDS.FACILITY_NAME.label}`}
      />

      {/* Location */}
      <FormikFormInput
        name={LOCATION_FIELDS.FACILITY_ADDRESS.name}
        label={LOCATION_FIELDS.FACILITY_ADDRESS.label}
        trim
        Required={LOCATION_FIELDS.FACILITY_ADDRESS.required}
        maxLength={LENGTH_CONSTANT.LIMIT.MAX_ADDRESS}
        className="h-8 !rounded-full"
        placeholder={`Enter ${LOCATION_FIELDS.FACILITY_ADDRESS.label}`}
        onChange={(value) => setLocationSearchTerm(value)}
      />
      {showList && (
        <div className="absolute z-50 rounded-md border bg-white shadow-lg">
          {fetchAddressList?.map((item, index) => (
            <button
              key={index}
              type="button"
              className="w-full border-b px-4 py-3 text-left hover:bg-gray-100 last:border-b-0"
              onClick={() =>
                onSelectPlace({
                  item,
                  type: 'facility',
                })
              }
            >
              {item.placePrediction.text.text}
            </button>
          ))}
        </div>
      )}

      {/* Apt  */}
      <div className=" grid grid-cols-1 lg:grid-cols-2 gap-5">
        <FormikFormInput
          name={LOCATION_FIELDS.FACILITY_ADDRESS_APT.name}
          label={LOCATION_FIELDS.FACILITY_ADDRESS_APT.label}
          trim
          maxLength={LENGTH_CONSTANT.LIMIT.MAX_APT_UNIT}
          className="h-8 !rounded-full"
          placeholder={`Enter ${LOCATION_FIELDS.FACILITY_ADDRESS_APT.label}`}
        />
        {/* Country */}
        <FormikFormSelect
          name={LOCATION_FIELDS.FACILITY_COUNTRY_ID.name}
          label={LOCATION_FIELDS.FACILITY_COUNTRY_ID.label}
          Required={LOCATION_FIELDS.FACILITY_COUNTRY_ID.required}
          placeholder={`Select ${LOCATION_FIELDS.FACILITY_COUNTRY_ID.label}`}
          className="h-8 !rounded-full"
          options={
            country?.map((state: { title: string; id: string }) => ({
              label: state.title,
              value: state.id,
            })) || []
          }
        />
      </div>

      {/* City + State + ZIP */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <FormikFormInput
          name={LOCATION_FIELDS.FACILITY_CITY.name}
          label={LOCATION_FIELDS.FACILITY_CITY.label}
          trim
          Required={LOCATION_FIELDS.FACILITY_CITY.required}
          className="h-8 !rounded-full"
          maxLength={LENGTH_CONSTANT.LIMIT.MAX_CITY}
          placeholder={`Enter ${LOCATION_FIELDS.FACILITY_CITY.label}`}
        />

        <FormikFormSelect
          name={LOCATION_FIELDS.FACILITY_STATE_ID.name}
          label={LOCATION_FIELDS.FACILITY_STATE_ID.label}
          placeholder={`Select ${LOCATION_FIELDS.FACILITY_STATE_ID.label}`}
          Required={LOCATION_FIELDS.FACILITY_STATE_ID.required}
          className="h-8 !rounded-full"
          options={
            state?.map((state: { title: string; id: string }) => ({
              label: state.title,
              value: state.id,
            })) || []
          }
        />

        <FormikFormInput
          name={LOCATION_FIELDS.FACILITY_ZIP_CODE.name}
          label={LOCATION_FIELDS.FACILITY_ZIP_CODE.label}
          trim
          Required={LOCATION_FIELDS.FACILITY_ZIP_CODE.required}
          filterType="number"
          maxLength={LENGTH_CONSTANT.LIMIT.ZIP_CODE}
          className="h-8 !rounded-full"
          placeholder={`Enter ${LOCATION_FIELDS.FACILITY_ZIP_CODE.label}`}
        />
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-between md:justify-end gap-3 pt-6">
        <Button
          onClick={onPrev}
          disabled={!isValid && isSubmitting}
          type="button"
          btnStyle="Secondary"
          className="h-8 w-full md:w-32"
          buttonText="Previous"
        />

        <Button
          onClick={onNext}
          disabled={!isValid && isSubmitting}
          type="button"
          btnStyle="Primary"
          className="h-8 w-full md:w-[100px]"
          buttonText="Next"
        />
      </div>
    </div>
  )
}

export default memo(FacilityServiceLocationInformation)
