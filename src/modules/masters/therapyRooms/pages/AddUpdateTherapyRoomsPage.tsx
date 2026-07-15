import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Formik, type FormikProps } from 'formik'
import { mapApiToForm } from '../utils/mapApiToForm'
import TherapyRoomsInformation from '../components/TherapyRoomsInformation'
import { initialValues, type TherapyRoomsI } from '../types/therapyRooms.type'
import { stepFields, stepSchemas } from '../validation/therapyRoomsSchema'
import { steps } from '../constants/constant'
import { THERAPY_ROOM_FIELDS } from '../constants/fields.constant'
import {
  therapyRoomsCreateUpdateThunk,
  therapyRoomsGetById,
} from '../features/therapyRooms.thunk'
import { ROUTES } from '@/routes/route.constant'
import {
  cleanPayload,
  decryptId,
  MobileStepper,
  PageHeader,
  SidebarStepper,
  useAppDispatch,
  useMediaQuery,
} from '@/shared'
import TherapyRoomsFormValidation from '../validation/TherapyRoomsFormValidation'

type StepApi = (
  values: Partial<TherapyRoomsI>,
  formik: FormikProps<TherapyRoomsI>,
) => Promise<void>
const AddUpdateTherapyRoomsPage = () => {
  const { id } = useParams<{ id?: string }>()
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const DEFAULT_ID = '00000000-0000-0000-0000-000000000000'
  const therapyParamsId = id ? decryptId(id) : ''
  const [therapyId, setTherapyId] = useState(therapyParamsId || DEFAULT_ID)
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [formInitialValues, setFormInitialValues] = useState(initialValues)

  useEffect(() => {
    const fetchTherapy = async () => {
      if (!therapyParamsId) return
      const res = await dispatch(therapyRoomsGetById({ id: therapyParamsId })).unwrap()
      const mapped = mapApiToForm(res.data)
      setFormInitialValues(mapped)
      setTherapyId(res.data.id ?? DEFAULT_ID)
    }
    fetchTherapy()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])

  const stepApis: StepApi[] = [
    async (values, formik) => {
      const payload = cleanPayload({
        [THERAPY_ROOM_FIELDS.ID.name]: therapyId,
        [THERAPY_ROOM_FIELDS.NAME.name]: values[THERAPY_ROOM_FIELDS.NAME.name],
        [THERAPY_ROOM_FIELDS.CAPACITY.name]: Number(
          values[THERAPY_ROOM_FIELDS.CAPACITY.name],
        ),
        [THERAPY_ROOM_FIELDS.DESCRIPTION.name]:
          values[THERAPY_ROOM_FIELDS.DESCRIPTION.name],
        [THERAPY_ROOM_FIELDS.IS_ACTIVE.name]: values[THERAPY_ROOM_FIELDS.IS_ACTIVE.name],
      })

      await updateTherapyAndForm(payload, formik)
    },
  ]

  const handleBack = () => {
    navigate(ROUTES.MASTERS.THERAPY_ROOMS.LIST.path)
  }

  const updateTherapyAndForm = async (
    payload: Partial<TherapyRoomsI> & { id: string },
    formik: FormikProps<TherapyRoomsI>,
  ) => {
    const res = await dispatch(therapyRoomsCreateUpdateThunk(payload)).unwrap()
    if (res?.statusCode === 200) {
      const agency = res?.data
      setTherapyId(res?.data?.id ?? DEFAULT_ID)
      setFormInitialValues((prev) => ({
        ...prev,
        ...mapApiToForm(agency, formik.values),
      }))
      handleBack()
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
          <div>
            <TherapyRoomsFormValidation
              step={step}
              initialValues={formInitialValues}
              isEdit={Boolean(therapyParamsId)}
              values={formik.values}
            />
            <PageHeader
              title="Add Therapy Rooms"
              titleClassName="text-2xl font-semibold"
              breadcrumbs={[
                { label: 'Masters' },
                {
                  label: 'Master Therapy Rooms',
                  href: ROUTES.MASTERS.THERAPY_ROOMS.LIST.path,
                },
                {
                  label: 'Add Therapy Rooms',
                  href: ROUTES.MASTERS.THERAPY_ROOMS.ADD.path,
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
export default AddUpdateTherapyRoomsPage
