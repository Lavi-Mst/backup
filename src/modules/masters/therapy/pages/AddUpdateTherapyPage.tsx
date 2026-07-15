import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Formik, type FormikProps } from 'formik'
import { mapApiToForm } from '../utils/therapyMapper'
import TherapyInformation from '../components/TherapyInformation'
import { initialValues, type FormValues, type TherapyI } from '../types/therapy.type'
import { stepFields, stepSchemas } from '../validation/therapySchema'
import { steps } from '../constants/steps.constant'
import { therapyCreateUpdateThunk, therapyGetById } from '../features/therapy.thunk'
import { getAllDropDownListThunk } from '../../location/features/location.thunk'
import { ROUTES } from '@/routes/route.constant'
import {
  cleanPayload,
  decryptId,
  MobileStepper,
  PageHeader,
  SidebarStepper,
  useAppDispatch,
  useAppSelector,
  useMediaQuery,
} from '@/shared'
import TherapyFormValidation from '../validation/TherapyFormValidation'

type StepApi = (
  values: Partial<FormValues>,
  formik: FormikProps<FormValues>,
) => Promise<void>
const AddUpdateTherapyPage = () => {
  const { id } = useParams<{ id?: string }>()
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const DEFAULT_ID = '00000000-0000-0000-0000-000000000000'
  const therapyParamsId = id ? decryptId(id) : undefined
  const [therapyId, setTherapyId] = useState(therapyParamsId || DEFAULT_ID)
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [formInitialValues, setFormInitialValues] = useState(initialValues)
  const { taxonomyCode } = useAppSelector((state) => state?.app?.dropdownList) || {}

  useEffect(() => {
    dispatch(getAllDropDownListThunk({ fields: 'taxonomyCode' }))
    const fetchTherapy = async () => {
      if (!therapyParamsId) return
      const res = await dispatch(therapyGetById({ id: therapyParamsId })).unwrap()
      const mapped = mapApiToForm(res.data)
      setFormInitialValues(mapped)
      setTherapyId(res.data.id)
    }
    fetchTherapy()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])

  const stepApis: StepApi[] = [
    async (values, formik) => {
      const existingTaxonomyCode = taxonomyCode?.find(
        (item) =>
          item.id === values?.taxonomyCodeId?.value &&
          item.code?.toLowerCase().includes('other'),
      )
      const payload = cleanPayload({
        id: therapyId,
        taxonomyCodeId: values.taxonomyCodeId?.value,
        taxonomyCodeOther: existingTaxonomyCode ? values.taxonomyCodeOther : null,
        name: values.name,
        description: values.description,
        isActive: values.isActive,
      })
      await updateTherapyAndForm(payload, formik)
    },
  ]
  const handleBack = () => {
    navigate(ROUTES.MASTERS.THERAPY.LIST.path)
  }

  const updateTherapyAndForm = async (
    payload: Partial<TherapyI> & { id: string },
    formik: FormikProps<FormValues>,
  ) => {
    const res = await dispatch(therapyCreateUpdateThunk(payload)).unwrap()
    if (res?.statusCode === 200) {
      const agency = res?.data
      setTherapyId(res?.data?.id)
      setFormInitialValues((prev) => ({
        ...prev,
        ...mapApiToForm(agency, formik.values),
      }))
      handleBack()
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
              return <TherapyInformation onNext={handleNext} />
            default:
              return null
          }
        }

        return (
          <div>
            <TherapyFormValidation
              step={step}
              initialValues={formInitialValues}
              isEdit={Boolean(therapyParamsId)}
              values={formik.values}
            />
            <PageHeader
              title={therapyParamsId ? 'Update Therapy' : 'Add Therapy'}
              titleClassName="text-2xl font-semibold"
              breadcrumbs={[
                { label: 'Masters' },
                { label: 'Master Therapy', href: ROUTES.MASTERS.THERAPY.LIST.path },
                {
                  label: `${therapyParamsId ? 'Update Therapy' : 'Add Therapy'}`,
                  href: ROUTES.MASTERS.THERAPY.ADD.path,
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
export default AddUpdateTherapyPage
