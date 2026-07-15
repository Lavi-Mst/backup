import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import GeneralOfficeInformation from '../components/GeneralOfficeInformation'
import { steps } from '../constants/steps.constant'
import {
  initialValues,
  type FormValues,
  type LocationI,
  type Suggestion,
} from '../types/location.type'
import { Formik, type FormikProps } from 'formik'
import { stepFields, stepSchemas } from '../validation/location.validation'
import FacilityServiceLocationInformation from '../components/FacilityServiceLocationInformation'
import BillingProviderInformation from '../components/BillingProviderInformation'
import {
  fetchLocationById,
  getAllDropDownListThunk,
  locationCreateUpdateThunk,
  locationGetById,
} from '../features/location.thunk'
import { ROUTES } from '@/routes/route.constant'
import { mapApiToForm } from '../utils/locationMapper'
import { LOCATION_FIELDS } from '../constants/fields.constant'
import {
  cleanPayload,
  decryptId,
  formatLocationData,
  PageHeader,
  SidebarStepper,
  useAddressSearch,
  useAppDispatch,
  useAppSelector,
  useMediaQuery,
  MobileStepper,
} from '@/shared'
import LocationFormValidation from '../validation/LocationFormValidation'

type StepApi = (
  values: Partial<FormValues>,
  formik: FormikProps<FormValues>,
) => Promise<void>

const AddUpdateLocationPage = () => {
  const { id } = useParams<{ id?: string }>()
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const DEFAULT_ID = '00000000-0000-0000-0000-000000000000'
  const locationParamsId = id ? decryptId(id) : undefined
  const [locationId, setLocationId] = useState(locationParamsId || DEFAULT_ID)
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [formInitialValues, setFormInitialValues] = useState(initialValues)
  const [locationSearchTerm, setLocationSearchTerm] = useState('')
  const { showList, fetchAddressList, setShowList } = useAddressSearch({
    searchValue: locationSearchTerm,
    delay: 2000,
  })
  const { state, country, taxonomyCode } =
    useAppSelector((state) => state?.app?.dropdownList) || {}

  // fetching data
  useEffect(() => {
    dispatch(getAllDropDownListThunk({ fields: 'state,country,taxonomyCode,facility' }))
    const fetchLocation = async () => {
      if (!locationParamsId) return
      const res = await dispatch(locationGetById({ id: locationParamsId })).unwrap()
      const mapped = mapApiToForm(res.data)
      setFormInitialValues(mapped)
      const completionStep = res.data.completionStep
      setStep(completionStep ?? 0)
      setLocationId(res.data.id)
    }
    setShowList(false)
    fetchLocation()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const stepApis: StepApi[] = [
    //step1: GeneralOfficeInformation
    async (values, formik) => {
      const payload = cleanPayload({
        [LOCATION_FIELDS.ID.name]: locationId,
        [LOCATION_FIELDS.TAX_ID.name]: values.taxId,
        [LOCATION_FIELDS.DESCRIPTION.name]: values.description,
        [LOCATION_FIELDS.END_TIME.name]: values.endTime,
        [LOCATION_FIELDS.EXT.name]: values.ext,
        [LOCATION_FIELDS.NAME.name]: values.name,
        [LOCATION_FIELDS.PHONE.name]: values.phoneNo,
        [LOCATION_FIELDS.START_TIME.name]: values.startTime,
        [LOCATION_FIELDS.COMPLETION_STEP.name]: '1',
      })
      await updateLocationAndForm(payload, formik, 1)
    },
    async (values, formik) => {
      const payload = cleanPayload({
        [LOCATION_FIELDS.ID.name]: locationId,
        [LOCATION_FIELDS.FACILITY_ID.name]: values.facilityId,
        [LOCATION_FIELDS.FACILITY_NPI_NUMBER.name]: values.facilityNpiNumber,
        [LOCATION_FIELDS.FACILITY_NAME.name]: values.facilityName,
        [LOCATION_FIELDS.FACILITY_ADDRESS.name]: values.facilityAddress,
        [LOCATION_FIELDS.FACILITY_ADDRESS_APT.name]: values.facilityAddressApt,
        [LOCATION_FIELDS.FACILITY_COUNTRY_ID.name]: values.facilityCountryId,
        [LOCATION_FIELDS.FACILITY_CITY.name]: values.facilityCity,
        [LOCATION_FIELDS.FACILITY_STATE_ID.name]: values.facilityStateId,
        [LOCATION_FIELDS.FACILITY_ZIP_CODE.name]: values.facilityZipCode,
        [LOCATION_FIELDS.COMPLETION_STEP.name]: '2',
      })
      await updateLocationAndForm(payload, formik, 2)
    },
    async (values, formik) => {
      const existingTaxonomyCode = taxonomyCode?.find(
        (item) =>
          item.id === values?.taxonomyCodeId?.value &&
          item.code?.toLowerCase().includes('other'),
      )
      const payload = {
        [LOCATION_FIELDS.ID.name]: locationId,
        [LOCATION_FIELDS.TAXONOMY_CODE_ID.name]: values.taxonomyCodeId?.value,
        [LOCATION_FIELDS.BILLING_PROVIDER_TAXONOMY_CODE.name]: existingTaxonomyCode
          ? values.billingProviderTaxonomyCode
          : null,
        [LOCATION_FIELDS.BILLING_NPI_NUMBER.name]: values.billingNpiNumber,
        [LOCATION_FIELDS.BILLING_ADDRESS.name]: values.billingAddress,
        [LOCATION_FIELDS.BILLING_ADDRESS_APT.name]: values.billingAddressApt,
        [LOCATION_FIELDS.BILLING_COUNTRY_ID.name]: values.billingCountryId,
        [LOCATION_FIELDS.BILLING_CITY.name]: values.billingCity,
        [LOCATION_FIELDS.BILLING_STATE_ID.name]: values.billingStateId,
        [LOCATION_FIELDS.BILLING_ZIP_CODE.name]: values.billingZipCode,
      }
      await updateLocationAndForm(payload, formik, 3)
    },
  ]
  const handleBack = () => {
    navigate(ROUTES.MASTERS.LOCATION.LIST.path)
  }

  const updateLocationAndForm = async (
    payload: Partial<LocationI> & { id: string },
    formik: FormikProps<FormValues>,
    nextStep?: number,
  ) => {
    const res = await dispatch(locationCreateUpdateThunk(payload)).unwrap()
    if (res?.statusCode === 200) {
      const agency = res?.data
      setLocationId(res?.data?.id)
      setFormInitialValues((prev) => ({
        ...prev,
        ...mapApiToForm(agency, formik.values),
      }))

      if (nextStep !== undefined) {
        if (nextStep === 3) {
          handleBack()
        } else {
          setStep(nextStep)
        }
      }
    }
  }
  const handlePrev = () => {
    if (step > 0) {
      setStep((prev) => prev - 1)
    }
  }
  return (
    <Formik<FormValues>
      initialValues={formInitialValues}
      validationSchema={stepSchemas[step]}
      enableReinitialize={true}
      onSubmit={() => {}}
    >
      {(formik) => {
        console.log('formik', formik)
        const handleSetSearchPlace = async ({
          item,
          type,
        }: {
          item: Suggestion
          type: 'facility' | 'taxonomy'
        }) => {
          try {
            const res = await dispatch(
              fetchLocationById({
                placeId: item?.placePrediction?.placeId,
              }),
            ).unwrap()

            const formattedData = formatLocationData({ data: res })
            setShowList(false)

            const stateData = state?.find(
              (s) =>
                s.title.toLowerCase() ===
                  formattedData?.administrative_area_level_1?.toLowerCase() ||
                s.code.toLowerCase() ===
                  formattedData?.administrative_area_level_1?.toLowerCase(),
            )

            const countryData = country?.find(
              (c) =>
                c.title.toLowerCase() === formattedData?.political?.toLowerCase() ||
                c.code.toLowerCase() === formattedData?.political?.toLowerCase(),
            )

            const address = res?.displayName?.text
            const city = formattedData?.locality
            const zipCode = formattedData?.postal_code
            const stateId = stateData?.id
            const countryId = countryData?.id

            if (type === 'facility') {
              formik.setFieldValue(LOCATION_FIELDS.FACILITY_ADDRESS.name, address)
              formik.setFieldValue(LOCATION_FIELDS.FACILITY_ZIP_CODE.name, zipCode)
              formik.setFieldValue(LOCATION_FIELDS.FACILITY_COUNTRY_ID.name, countryId)
              formik.setFieldValue(LOCATION_FIELDS.FACILITY_STATE_ID.name, stateId)
              formik.setFieldValue(LOCATION_FIELDS.FACILITY_CITY.name, city)
            }

            if (type === 'taxonomy') {
              formik.setFieldValue(LOCATION_FIELDS.BILLING_ADDRESS.name, address)
              formik.setFieldValue(LOCATION_FIELDS.BILLING_ZIP_CODE.name, zipCode)
              formik.setFieldValue(LOCATION_FIELDS.BILLING_COUNTRY_ID.name, countryId)
              formik.setFieldValue(LOCATION_FIELDS.BILLING_STATE_ID.name, stateId)
              formik.setFieldValue(LOCATION_FIELDS.BILLING_CITY.name, city)
            }
          } catch (error) {
            console.error('Failed to fetch location:', error)
          }
        }
        const handleNext = async () => {
          const errors = await formik.validateForm()
          const currentFields = stepFields[step]

          const hasErrors = currentFields.some(
            (field) => !!errors[field as keyof FormValues],
          )
          if (hasErrors) {
            currentFields.forEach((field) => {
              formik.setFieldTouched(field as keyof FormValues, true)
            })
            return
          }

          const existingErrors = formik.status?.existingErrors ?? {}
          const hasExistingErrors = currentFields.some((field) => !!existingErrors[field])

          if (hasExistingErrors) {
            currentFields.forEach((field) =>
              formik.setFieldTouched(field as keyof FormValues, true, false),
            )
            return
          }
          const stepValues = Object.fromEntries(
            currentFields.map((field) => [
              field,
              formik.values[field as keyof FormValues],
            ]),
          ) as Partial<FormValues>
          try {
            await stepApis[step](stepValues as FormValues, formik)
          } catch (err) {
            console.error(err)
          }
        }
        const renderStep = () => {
          switch (step) {
            case 0:
              return <GeneralOfficeInformation onNext={handleNext} />
            case 1:
              return (
                <FacilityServiceLocationInformation
                  onNext={handleNext}
                  onPrev={handlePrev}
                  setLocationSearchTerm={setLocationSearchTerm}
                  fetchAddressList={fetchAddressList}
                  onSelectPlace={handleSetSearchPlace}
                  showList={showList}
                />
              )
            case 2:
              return (
                <BillingProviderInformation
                  onNext={handleNext}
                  onPrev={handlePrev}
                  setLocationSearchTerm={setLocationSearchTerm}
                  fetchAddressList={fetchAddressList}
                  onSelectPlace={handleSetSearchPlace}
                  showList={showList}
                />
              )
            default:
              return null
          }
        }

        return (
          <div>
            <LocationFormValidation
              step={step}
              initialValues={formInitialValues}
              isEdit={Boolean(locationId === DEFAULT_ID ? undefined : locationId)}
              values={formik.values}
            />
            <PageHeader
              title={locationParamsId ? 'Update Location' : 'Add Location'}
              titleClassName="text-2xl font-semibold"
              breadcrumbs={[
                { label: 'Masters' },
                { label: 'Master Location', href: ROUTES.MASTERS.LOCATION.LIST.path },
                {
                  label: `${locationParamsId ? 'Update Location' : 'Add Location'}`,
                  href: ROUTES.MASTERS.LOCATION.ADD.path,
                },
              ]}
              showBackButton
              handleBackButton={handleBack}
            />
            <div className="flex gap-3">
              {!isMobile && (
                <SidebarStepper
                  currentStep={step}
                  setStep={setStep}
                  id={Boolean(locationId !== DEFAULT_ID)}
                  steps={steps}
                />
              )}

              <div className="flex-1 overflow-y-auto">
                {isMobile ? (
                  <MobileStepper
                    steps={steps}
                    currentStep={step}
                    setStep={setStep}
                    id={Boolean(locationId !== DEFAULT_ID)}
                  >
                    {renderStep()}
                  </MobileStepper>
                ) : (
                  <div className=" h-[75vh] w-full overflow-y-auto">{renderStep()}</div>
                )}
              </div>
            </div>
          </div>
        )
      }}
    </Formik>
  )
}
export default AddUpdateLocationPage
