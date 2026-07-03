import { useFormikContext } from 'formik'
import type { PermissionModuleI, RolesI } from '../types/role.type'
import PageHeader from '@/shared/components/pageHeader/PageHeader'
import FormikFormInput from '@/shared/ui/form/FormikFormInput'
import { LENGTH_CONSTANT } from '@/shared/constants/length_constant'
import Button from '@/shared/ui/button/Button'
import { ROLE_FIELDS } from '../constants/fields.constant'
import PermissionsSelector from '@/shared/components/permissionSelector/PermissionSelector'
import { useAppDispatch, useAppSelector } from '@/shared/hooks/hook'
import { useEffect } from 'react'
import { getAllPermissionListing } from '../features/role.thunk'
import CustomCheckbox from '@/shared/ui/form/CustomCheckBox'
import Loader from '@/shared/ui/loader/Loader'

interface TherapyInformationProps {
  onNext?: () => void
}
const RoleForm = ({ onNext }: TherapyInformationProps) => {
  const dispatch = useAppDispatch()
  const { permissionListing, roleGetById, loading } = useAppSelector(
    (state) => state.masterRole,
  )
  const { isValid, isSubmitting, setFieldValue, values, errors } =
    useFormikContext<RolesI>()

  useEffect(() => {
    dispatch(getAllPermissionListing())
  }, [dispatch])

  return (
    <div className="space-y-5 md:px-14">
      <PageHeader
        title="Role Permission"
        tooltipText=""
        className="hidden md:block text-2xl pt-3 !pb-2"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-5">
        <FormikFormInput
          name={ROLE_FIELDS.NAME.name}
          label={ROLE_FIELDS.NAME.label}
          trimStart
          Required
          maxLength={LENGTH_CONSTANT.LIMIT.MAX_NAME}
          placeholder={`Enter ${ROLE_FIELDS.NAME.label}`}
          className="h-8 !rounded-full"
        />

        <FormikFormInput
          name={ROLE_FIELDS.DESCRIPTION.name}
          label={ROLE_FIELDS.DESCRIPTION.label}
          trim={true}
          maxLength={LENGTH_CONSTANT.LIMIT.DESCRIPTION}
          placeholder="Enter Description"
          className="h-8 !rounded-full"
        />

        <CustomCheckbox
          checked={values[ROLE_FIELDS.IS_ACTIVE.name]}
          label={ROLE_FIELDS.IS_ACTIVE.label}
          onChange={(checked) => setFieldValue(ROLE_FIELDS.IS_ACTIVE.name, checked)}
        />
      </div>
      <div className="w-full flex flex-col">
        <PermissionsSelector
          title="Select Permission"
          allPermissionList={permissionListing as PermissionModuleI[]}
          roleData={roleGetById}
          error={errors?.actionIds}
          onChange={(actions) => {
            setFieldValue(ROLE_FIELDS.ACTIONS.name, actions)
          }}
        />

        <div className="flex justify-end mt-4">
          <Button
            onClick={onNext}
            type="submit"
            btnStyle="Primary"
            className="h-12 w-28 !rounded-3xl"
            buttonText={ROLE_FIELDS.BTN_TEXT.ADD}
            disabled={!isValid || isSubmitting}
          />
        </div>
      </div>
      {loading && <Loader />}
    </div>
  )
}

export default RoleForm
