import PageHeader from '@/shared/components/pageHeader/PageHeader'
import GeneralOfficeInformation from './addLocation/components/GeneralOfficeInformation'
import useMediaQuery from '@/shared/hooks/useMediaQuery'
import SidebarStepper from '@/shared/ui/sideStepper/SidebarStepper'
import { steps } from '../constants/steps.constant'
import { useEffect, useState } from 'react'
import { decryptId } from '@/shared/utils/crypto'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/shared/hooks/hook'
import {
  initialValues,
  type FormValues,
  type LocationI,
  type Suggestion,
} from '../types/masterLocation.type'
import { Formik, type FormikProps } from 'formik'
import { stepFields, stepSchemas } from '../validation/LocationSchema'
import MobileStepper from '@/shared/ui/mobileStepper/MobileSideBar'
import { cleanPayload } from '@/shared/utils/cleanPayload'
import FacilityServiceLocationInformation from './addLocation/components/FacilityServiceLocationInformation'
import useAddressSearch from '@/shared/hooks/useAddressSearch'
import BillingProviderInformation from './addLocation/components/BillingProviderInformation'
import {
  fetchLocationById,
  getAllDropDownListThunk,
  locationCreateUpdateThunk,
  locationGetById,
} from '../features/masterLocation.thunk'
import { mapApiToForm } from './addLocation/utils/mapApiToForm'
import formatLocationData from '@/shared/utils/formatLocationData'
import { ROUTES } from '@/routes/route.constant'

type StepApi = (
  values: Partial<FormValues>,
  formik: FormikProps<FormValues>,
) => Promise<void>
const AddUpdateLocation = () => {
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
    delay: 1000,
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
        id: locationId,
        taxId: values.taxId,
        description: values.description,
        endTime: values.endTime,
        ext: values.ext,
        name: values.name,
        phoneNo: values.phoneNo,
        startTime: values.startTime,
        completionStep: '1',
      })
      await updateLocationAndForm(payload, formik, 1)
    },
    async (values, formik) => {
      const payload = cleanPayload({
        id: locationId,
        facilityId: values.facilityId,
        facilityNpiNumber: values.facilityNpiNumber,
        facilityName: values.facilityName,
        facilityAddress: values.facilityAddress,
        facilityAddressApt: values.facilityAddressApt,
        facilityCountryId: values.facilityCountryId,
        facilityCity: values.facilityCity,
        facilityStateId: values.facilityStateId,
        facilityZipCode: values.facilityZipCode,
        completionStep: '2',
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
        id: locationId,
        taxonomyCodeId: values.taxonomyCodeId?.value,
        billingProviderTaxonomyCode: existingTaxonomyCode
          ? values.billingProviderTaxonomyCode
          : null,
        billingNpiNumber: values.billingNpiNumber,
        billingAddress: values.billingAddress,
        billingAddressApt: values.billingAddressApt,
        billingCountryId: values.billingCountryId,
        billingCity: values.billingCity,
        billingStateId: values.billingStateId,
        billingZipCode: values.billingZipCode,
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
              formik.setFieldValue('facilityAddress', address)
              formik.setFieldValue('facilityZipCode', zipCode)
              formik.setFieldValue('facilityCountryId', countryId)
              formik.setFieldValue('facilityStateId', stateId)
              formik.setFieldValue('facilityCity', city)
            }

            if (type === 'taxonomy') {
              formik.setFieldValue('billingAddress', address)
              formik.setFieldValue('billingZipCode', zipCode)
              formik.setFieldValue('billingCountryId', countryId)
              formik.setFieldValue('billingStateId', stateId)
              formik.setFieldValue('billingCity', city)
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
          <div className="">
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
export default AddUpdateLocation
