import { useFormikContext } from 'formik'
import type { PermissionModuleI, RoleFormProps, RolesI } from '../types/role.type'
import { ROLE_FIELDS } from '../constants/fields.constant'
import { useEffect } from 'react'
import { getAllPermissionListing } from '../features/role.thunk'
import {
  Button,
  CustomCheckbox,
  FormikFormInput,
  LENGTH_CONSTANT,
  Loader,
  PageHeader,
  useAppDispatch,
  useAppSelector,
  PermissionsSelector,
} from '@/shared'

const RoleForm = ({ onNext }: RoleFormProps) => {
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
      <div className="hidden gap-2 items-center md:flex">
        <PageHeader title="Role Permission" className="text-2xl" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-5">
        <FormikFormInput
          name={ROLE_FIELDS.NAME.name}
          label={ROLE_FIELDS.NAME.label}
          trimStart
          Required={ROLE_FIELDS.NAME.required}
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
            className="w-1/2 md:w-auto"
            radius="pill"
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
