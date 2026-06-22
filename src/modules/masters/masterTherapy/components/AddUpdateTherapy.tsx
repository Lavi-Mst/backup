import PageHeader from '@/shared/components/pageHeader/PageHeader'
import useMediaQuery from '@/shared/hooks/useMediaQuery'
import SidebarStepper from '@/shared/ui/sideStepper/SidebarStepper'
import { useEffect, useState } from 'react'
import { decryptId } from '@/shared/utils/crypto'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/shared/hooks/hook'
import { Formik, type FormikProps } from 'formik'
import MobileStepper from '@/shared/ui/mobileStepper/MobileSideBar'
import { cleanPayload } from '@/shared/utils/cleanPayload'
import { mapApiToForm } from './utils/mapApiToForm'
import TherapyInformation from './TherapyInformation'
import { initialValues, type FormValues, type TherapyI } from '../types/therapy.type'
import { stepFields, stepSchemas } from '../validation/therapySchema'
import { steps } from '../constants/steps.constant'
import { therapyCreateUpdateThunk, therapyGetById } from '../features/masterTherapy.thunk'
import { getAllDropDownListThunk } from '../../masterLocation/features/masterLocation.thunk'

type StepApi = (
  values: Partial<FormValues>,
  formik: FormikProps<FormValues>,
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
      await updateTherapyAndForm(payload, formik, 3)
    },
  ]
  const handleBack = () => {
    navigate('/master-therapy')
  }

  const updateTherapyAndForm = async (
    payload: Partial<TherapyI> & { id: string },
    formik: FormikProps<FormValues>,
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
    <Formik<FormValues>
      initialValues={formInitialValues}
      validationSchema={stepSchemas[step]}
      enableReinitialize={true}
      onSubmit={() => {}}
    >
      {(formik) => {
        console.log(formik.errors)
        console.log(formik.values)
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
              return <TherapyInformation onNext={handleNext} />
            default:
              return null
          }
        }

        return (
          <div className="">
            <PageHeader
              title={therapyParamsId ? 'Update Therapy' : 'Add Therapy'}
              titleClassName="text-2xl font-semibold"
              breadcrumbs={[
                { label: 'Masters' },
                { label: 'Master Therapy', href: '/master-therapy' },
                {
                  label: `${therapyParamsId ? 'Update Therapy' : 'Add Therapy'}`,
                  href: '/master-therapy/add',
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
export default AddUpdateTherapy
