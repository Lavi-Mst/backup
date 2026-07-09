import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Formik, type FormikProps } from 'formik'
import {
  cleanPayload,
  decryptId,
  MobileStepper,
  PageHeader,
  SidebarStepper,
  useAppDispatch,
  useMediaQuery,
} from '@/shared'
import RoleForm from '../components/RoleForm'
import { initialValues, type RolesI } from '../types/role.type'
import { stepFields, stepSchemas } from '../validation/roleSchema'
import { steps } from '../constants/steps.constant'
import { roleCreateThunk, roleGetById, roleUpdateThunk } from '../features/role.thunk'
import { ROLE_FIELDS } from '../constants/fields.constant'
import { ROUTES } from '@/routes/route.constant'
import { mapApiToForm } from '../utils/roleMapper'
import RoleFormValidation from '../validation/RoleFormValidation'

type StepApi = (values: Partial<RolesI>, formik: FormikProps<RolesI>) => Promise<void>
const AddUpdateRolePage = () => {
  const { id } = useParams<{ id?: string }>()
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const roleParamsId = id ? decryptId(id) : undefined
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [formInitialValues, setFormInitialValues] = useState(initialValues)

  useEffect(() => {
    const fetchTherapy = async () => {
      if (!roleParamsId) return
      const res = await dispatch(roleGetById({ id: roleParamsId })).unwrap()
      const mapped = mapApiToForm(res.data)
      setFormInitialValues(mapped)
    }
    fetchTherapy()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])

  const stepApis: StepApi[] = [
    async (values) => {
      const payload = cleanPayload({
        roleId: roleParamsId ? roleParamsId : undefined,
        [ROLE_FIELDS.NAME.name]: values[ROLE_FIELDS.NAME.name],
        [ROLE_FIELDS.DESCRIPTION.name]: values[ROLE_FIELDS.DESCRIPTION.name],
        [ROLE_FIELDS.IS_ACTIVE.name]: values[ROLE_FIELDS.IS_ACTIVE.name],
        [ROLE_FIELDS.ACTIONS.name]: values[ROLE_FIELDS.ACTIONS.name],
      })

      await updateRoleAndForm(payload)
    },
  ]

  const handleBack = () => {
    navigate(ROUTES.MASTERS.ROLE.LIST.path)
  }

  const updateRoleAndForm = async (
    payload: Partial<RolesI> & { roleId: string | undefined },
  ) => {
    let res
    if (roleParamsId) {
      res = await dispatch(roleUpdateThunk(payload)).unwrap()
    } else {
      res = await dispatch(roleCreateThunk(payload)).unwrap()
    }

    if ([200, 201].includes(res?.statusCode)) {
      handleBack()
    }
  }
  return (
    <Formik<RolesI>
      initialValues={formInitialValues}
      validationSchema={stepSchemas[step]}
      enableReinitialize={true}
      onSubmit={() => {}}
    >
      {(formik) => {
        const handleNext = async () => {
          const errors = await formik.validateForm()
          const currentFields = stepFields[step]
          const hasErrors = currentFields.some((field) => !!errors[field as keyof RolesI])
          if (hasErrors) {
            currentFields.forEach((field) => {
              formik.setFieldTouched(field as keyof RolesI, true)
            })
            return
          }

          const existingErrors = formik.status?.existingErrors ?? {}
          const hasExistingErrors = currentFields.some((field) => !!existingErrors[field])

          if (hasExistingErrors) {
            currentFields.forEach((field) =>
              formik.setFieldTouched(field as keyof RolesI, true, false),
            )
            return
          }
          const stepValues = Object.fromEntries(
            currentFields.map((field) => [field, formik.values[field as keyof RolesI]]),
          ) as Partial<RolesI>
          try {
            await stepApis[step](stepValues as RolesI, formik)
          } catch (err) {
            console.error(err)
          }
        }
        const renderStep = () => {
          switch (step) {
            case 0:
              return <RoleForm onNext={handleNext} />
            default:
              return null
          }
        }

        return (
          <div>
            <RoleFormValidation
              step={step}
              initialValues={formInitialValues}
              isEdit={Boolean(roleParamsId)}
              values={formik.values}
            />
            <PageHeader
              title="Add Role"
              titleClassName="text-2xl font-semibold"
              breadcrumbs={[
                { label: 'Masters' },
                { label: 'Master Role', href: ROUTES.MASTERS.ROLE.LIST.path },
                { label: 'Add Role', href: ROUTES.MASTERS.ROLE.ADD.path },
              ]}
              showBackButton
              handleBackButton={handleBack}
            />
            <div className="flex gap-3">
              {!isMobile && (
                <SidebarStepper
                  currentStep={step}
                  setStep={setStep}
                  id={Boolean(roleParamsId)}
                  steps={steps}
                />
              )}

              <div className="flex-1 overflow-y-auto">
                {isMobile ? (
                  <MobileStepper
                    steps={steps}
                    currentStep={step}
                    setStep={setStep}
                    id={Boolean(roleParamsId)}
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
export default AddUpdateRolePage
