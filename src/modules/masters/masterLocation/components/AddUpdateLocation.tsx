import PageHeader from '@/shared/components/pageHeader/PageHeader'

import GeneralOfficeInformation from './addLocation/components/GeneralOfficeInformation'
import useMediaQuery from '@/shared/hooks/useMediaQuery'
import SidebarStepper from '@/shared/ui/sideStepper/SidebarStepper'
import { steps } from '../constants/steps.constant'
import {  useState } from 'react'
import { decryptId } from '@/shared/utils/crypto'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch } from '@/shared/hooks/hook'
import { initialValues, type FormValues } from '../types/masterLocation.type'
import { Formik, type FormikProps } from 'formik'
import { stepFields, stepSchemas } from '../validation/LocationSchema'
import MobileStepper from '@/shared/ui/mobileStepper/MobileSideBar'
import { cleanPayload } from '@/shared/utils/cleanPayload'
import FacilityServiceLocationInformation from './addLocation/components/FacilityServiceLocationInformation'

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
  const [locationId, setlocationId] = useState(locationParamsId || DEFAULT_ID)
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [formInitialValues, setFormInitialValues] = useState(initialValues)

  // // fetching data
  // useEffect(() => {
  //   const fetchLocation = async () => {
  //     if (!locationParamsId) return
  //     // const res = await dispatch(agencyGetById({ id: locationParamsId })).unwrap()
  //     const mapped = mapApiToForm(res.data)
  //     setFormInitialValues(mapped)
  //     setlocationId(res.data.id)
  //   }
  //   fetchLocation()
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [])


  const stepApis: StepApi[] = [
    //step1: GeneralOfficeInformation
    async (values, formik) => {
      
      const payload = cleanPayload({
        id: locationId,
        taxId: values.taxId,
        description: values.description,
        endTime: values.endTime,
        ext: values.ext,
        phoneNo: values.phoneNo,
        startTime: values.startTime,
      })
      console.log(payload)
      console.log(formik)
    
      // await updateLocationAndForm(payload, formik, 1)
    },]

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
      onSubmit={() => { }}
    >
      {(formik) => {
  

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
              return <FacilityServiceLocationInformation onNext={handleNext} onPrev={handlePrev} />
              case 1:
              return <GeneralOfficeInformation onNext={handleNext}  />
          }
        }

        return (
          <div className=''>
            <PageHeader
              title="Add Location"
              titleClassName="text-2xl font-semibold"
              breadcrumbs={[
                { label: 'Masters' },
                { label: 'Master Location', href: '/master-location' },
                { label: 'Add Location', href: '/master-location/add' },
              ]}
              showBackButton
              handleBackButton={() => navigate('/master-location')}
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
                  <div className=" h-[70vh] w-full overflow-y-auto">
                    {renderStep()}
                  </div>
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
