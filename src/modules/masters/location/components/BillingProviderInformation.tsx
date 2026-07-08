import { useFormikContext } from 'formik'
import type { FormValues, Suggestion } from '../types/location.type'
import { LOCATION_FIELDS } from '../constants/fields.constant'
import {
  Button,
  FormikFormInput,
  FormikFormSelect,
  LENGTH_CONSTANT,
  OTHER,
  PageHeader,
  useAppSelector,
} from '@/shared'
type SelectedPlace = {
  item: Suggestion
  type: 'facility' | 'taxonomy'
}
interface BillingProviderInformationProps {
  onNext: () => void
  onPrev: () => void
  fetchAddressList: Suggestion[]
  showList: boolean
  onSelectPlace: (data: SelectedPlace) => Promise<void>
  setLocationSearchTerm: (arg: string) => void
}
const BillingProviderInformation = ({
  onNext,
  onPrev,
  fetchAddressList,
  showList,
  onSelectPlace,
  setLocationSearchTerm,
}: BillingProviderInformationProps) => {
  const { isValid, isSubmitting, values } = useFormikContext<FormValues>()

  const { country, state, taxonomyCode } =
    useAppSelector((state) => state?.app?.dropdownList) || {}

  const existingTaxonomyCode = taxonomyCode?.find(
    (item) =>
      item.id === values[LOCATION_FIELDS.TAXONOMY_CODE_ID.name]?.value &&
      item.code?.toLowerCase().includes(OTHER),
  )

  const shouldShowTaxonomyField =
    values?.[LOCATION_FIELDS.TAXONOMY_CODE_ID.name]?.label?.trim()?.toLowerCase() ===
      OTHER || !!existingTaxonomyCode

  return (
    <div className=" relative space-y-3 md:px-14">
      <div className="flex items-center gap-2">
        <PageHeader
          title="Billing Provider Information / Box33"
          isToolTip={true}
          tooltipText=""
        />
      </div>
      {/* Facility Type + NPI */}
      <div className=" lg:flex gap-3">
        <FormikFormSelect
          name={LOCATION_FIELDS.TAXONOMY_CODE_ID.name}
          label={LOCATION_FIELDS.TAXONOMY_CODE_ID.label}
          placeholder="Select"
          className="h-8 !rounded-full"
          storeAs="object"
          Required={LOCATION_FIELDS.TAXONOMY_CODE_ID.required}
          options={
            taxonomyCode?.map((item: { title: string; id: string; code: string }) => ({
              label: [
                item.code,
                item.title?.trim().toLowerCase() === OTHER.trim().toLowerCase()
                  ? ''
                  : item?.title,
              ]
                .filter(Boolean)
                .join('-'),
              value: item.id,
            })) || []
          }
        />
        {shouldShowTaxonomyField && (
          <FormikFormInput
            name={LOCATION_FIELDS.BILLING_PROVIDER_TAXONOMY_CODE.name}
            label={LOCATION_FIELDS.BILLING_PROVIDER_TAXONOMY_CODE.label}
            trim
            Required={LOCATION_FIELDS.BILLING_PROVIDER_TAXONOMY_CODE.required}
            filterType="number"
            maxLength={10}
            className="h-8 !rounded-full"
            placeholder={`Enter ${LOCATION_FIELDS.BILLING_PROVIDER_TAXONOMY_CODE.label}`}
          />
        )}
        <FormikFormInput
          name={LOCATION_FIELDS.BILLING_NPI_NUMBER.name}
          label={LOCATION_FIELDS.BILLING_NPI_NUMBER.label}
          trim
          filterType="number"
          maxLength={10}
          className="h-8 !rounded-full"
          placeholder={`Enter ${LOCATION_FIELDS.BILLING_NPI_NUMBER.label}`}
        />
      </div>
      {/* Facility Name */}
      <FormikFormInput
        name={LOCATION_FIELDS.BILLING_PROVIDER_NAME.name}
        label={LOCATION_FIELDS.BILLING_PROVIDER_NAME.label}
        trim
        maxLength={LENGTH_CONSTANT.LIMIT.MAX_NAME}
        className="h-8 !rounded-full"
        placeholder={`Enter ${LOCATION_FIELDS.BILLING_PROVIDER_NAME.label}`}
      />
      {/* Location */}
      <FormikFormInput
        name={LOCATION_FIELDS.BILLING_ADDRESS.name}
        label={LOCATION_FIELDS.BILLING_ADDRESS.label}
        trim
        maxLength={LENGTH_CONSTANT.LIMIT.MAX_ADDRESS}
        className="h-8 !rounded-full"
        placeholder={`Enter ${LOCATION_FIELDS.BILLING_ADDRESS.label}`}
        onChange={(value) => setLocationSearchTerm(value)}
      />
      {showList && (
        <div className="absolute z-50 rounded-md border bg-white shadow-lg">
          {fetchAddressList?.map((item, index) => (
            <button
              key={index}
              type="button"
              className="w-full border-b px-4 py-3 text-left hover:bg-gray-100 last:border-b-0"
              onClick={() => onSelectPlace({ item, type: 'taxonomy' })}
            >
              {item.placePrediction.text.text}
            </button>
          ))}
        </div>
      )}
      {/* Apt + Country */}
      <div className=" grid grid-cols-1 lg:grid-cols-2 gap-5">
        <FormikFormInput
          name={LOCATION_FIELDS.BILLING_ADDRESS_APT.name}
          label={LOCATION_FIELDS.BILLING_ADDRESS_APT.label}
          trim
          maxLength={100}
          className="h-8 !rounded-full"
          placeholder={`Enter ${LOCATION_FIELDS.BILLING_ADDRESS_APT.label}`}
        />
        <FormikFormSelect
          name={LOCATION_FIELDS.BILLING_COUNTRY_ID.name}
          label={LOCATION_FIELDS.BILLING_COUNTRY_ID.label}
          placeholder={`Select ${LOCATION_FIELDS.BILLING_COUNTRY_ID.label}`}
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
          name={LOCATION_FIELDS.BILLING_CITY.name}
          label={LOCATION_FIELDS.BILLING_CITY.label}
          trim
          maxLength={100}
          className="h-8 !rounded-full"
          placeholder="Enter"
        />
        <FormikFormSelect
          name={LOCATION_FIELDS.BILLING_STATE_ID.name}
          label={LOCATION_FIELDS.BILLING_STATE_ID.label}
          placeholder={`Select ${LOCATION_FIELDS.BILLING_STATE_ID.label}`}
          className="h-8 !rounded-full"
          options={
            state?.map((state: { title: string; id: string }) => ({
              label: state.title,
              value: state.id,
            })) || []
          }
        />
        <FormikFormInput
          name={LOCATION_FIELDS.BILLING_ZIP_CODE.name}
          label={LOCATION_FIELDS.BILLING_ZIP_CODE.label}
          trim
          filterType="number"
          maxLength={10}
          className="h-8 !rounded-full"
          placeholder="Enter"
        />
      </div>
      {/* Buttons */}
      <div className="flex items-center justify-between md:justify-end gap-3 pt-6">
        <Button
          onClick={onPrev}
          disabled={!isValid && isSubmitting}
          type="button"
          btnStyle="Secondary"
          className="h-8 w-full md:w-[120px]"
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

export default BillingProviderInformation
