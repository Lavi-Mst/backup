import PageHeader from '@/shared/components/pageHeader/PageHeader'
import useMediaQuery from '@/shared/hooks/useMediaQuery'
import SidebarStepper from '@/shared/ui/sideStepper/SidebarStepper'
import { useEffect, useState } from 'react'
import { decryptId } from '@/shared/utils/crypto'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch } from '@/shared/hooks/hook'
import { Formik, type FormikProps } from 'formik'
import MobileStepper from '@/shared/ui/mobileStepper/MobileSideBar'
import { cleanPayload } from '@/shared/utils/cleanPayload'
import { mapApiToForm } from './utils/mapApiToForm'
import TherapyRoomsInformation from './TherapyRoomsInformation'
import { initialValues, type TherapyRoomsI } from '../types/therapyRooms.type'
import { stepFields, stepSchemas } from '../validation/therapyRoomsSchema'
import { steps } from '../constants/steps.constant'
import {
  therapyCreateUpdateThunk,
  therapyGetById,
} from '../features/masterTherapyRooms.thunk'
import { THERAPY_ROOM_FIELDS } from '../constants/fields.constant'

type StepApi = (
  values: Partial<TherapyRoomsI>,
  formik: FormikProps<TherapyRoomsI>,
) => Promise<void>
const AddUpdateTherapy = () => {
  const { id } = useParams<{ id?: string }>()
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const DEFAULT_ID = '00000000-0000-0000-0000-000000000000'
  const therapyParamsId = id ? decryptId(id) : undefined
  const [therapyId, setTherapyId] = useState(therapyParamsId || DEFAULT_ID)
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [formInitialValues, setFormInitialValues] = useState(initialValues)

  useEffect(() => {
    const fetchTherapy = async () => {
      if (!therapyParamsId) return
      const res = await dispatch(therapyGetById({ id: therapyParamsId })).unwrap()
      const mapped = mapApiToForm(res.data)
      setFormInitialValues(mapped)
      setTherapyId(res.data.id)
    }
    fetchTherapy()
  }, [dispatch])

  const stepApis: StepApi[] = [
    async (values, formik) => {
      const payload = cleanPayload({
        [THERAPY_ROOM_FIELDS.ID.name]: therapyId,
        [THERAPY_ROOM_FIELDS.NAME.name]: values[THERAPY_ROOM_FIELDS.NAME.name],
        [THERAPY_ROOM_FIELDS.CAPACITY.name]: values[THERAPY_ROOM_FIELDS.CAPACITY.name],
        [THERAPY_ROOM_FIELDS.DESCRIPTION.name]:
          values[THERAPY_ROOM_FIELDS.DESCRIPTION.name],
        [THERAPY_ROOM_FIELDS.IS_ACTIVE.name]: values[THERAPY_ROOM_FIELDS.IS_ACTIVE.name],
      })

      // await updateTherapyAndForm(payload, formik, 3)
    },
  ]

  const handleBack = () => {
    navigate('/master-therapy-rooms')
  }

  const updateTherapyAndForm = async (
    payload: Partial<TherapyRoomsI> & { id: string },
    formik: FormikProps<TherapyRoomsI>,
    nextStep?: number,
  ) => {
    const res = await dispatch(therapyCreateUpdateThunk(payload)).unwrap()
    if (res?.statusCode === 200) {
      const agency = res?.data
      setTherapyId(res?.data?.id)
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
  return (
    <Formik<TherapyRoomsI>
      initialValues={formInitialValues}
      validationSchema={stepSchemas[step]}
      enableReinitialize={true}
      onSubmit={() => {}}
    >
      {(formik) => {
        const handleNext = async () => {
          const errors = await formik.validateForm()
          const currentFields = stepFields[step]
          const hasErrors = currentFields.some(
            (field) => !!errors[field as keyof TherapyRoomsI],
          )
          if (hasErrors) {
            currentFields.forEach((field) => {
              formik.setFieldTouched(field as keyof TherapyRoomsI, true)
            })
            return
          }
          const stepValues = Object.fromEntries(
            currentFields.map((field) => [
              field,
              formik.values[field as keyof TherapyRoomsI],
            ]),
          ) as Partial<TherapyRoomsI>
          try {
            await stepApis[step](stepValues as TherapyRoomsI, formik)
          } catch (err) {
            console.error(err)
          }
        }
        const renderStep = () => {
          switch (step) {
            case 0:
              return <TherapyRoomsInformation onNext={handleNext} />
            default:
              return null
          }
        }

        return (
          <div className="">
            <PageHeader
              title="Add Therapy Rooms"
              titleClassName="text-2xl font-semibold"
              breadcrumbs={[
                { label: 'Masters' },
                { label: 'Master Therapy Rooms', href: '/master-therapy-rooms' },
                { label: 'Add Therapy Rooms', href: '/master-therapy-rooms/add' },
              ]}
              showBackButton
              handleBackButton={handleBack}
            />
            <div className="flex gap-3">
              {!isMobile && (
                <SidebarStepper
                  currentStep={step}
                  setStep={setStep}
                  id={Boolean(therapyId !== DEFAULT_ID)}
                  steps={steps}
                />
              )}

              <div className="flex-1 overflow-y-auto">
                {isMobile ? (
                  <MobileStepper
                    steps={steps}
                    currentStep={step}
                    setStep={setStep}
                    id={Boolean(therapyId !== DEFAULT_ID)}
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
export default AddUpdateTherapy
