import { useField } from 'formik'
import Dropdown from '@/shared/ui/dropdown/Dropdown'

type Option = {
  label: string
  value: string
}
type FieldValue = string | Option | null

interface FormikFormSelectProps {
  name: string
  label?: string
  className?: string
  options: (Option | string)[]
  Required?: boolean
  placeholder?: string
  onChange?: (option: Option | null) => void
  storeAs?: 'value' | 'object'
}

const FormikFormSelect = ({
  name,
  options,
  onChange,
  storeAs = 'value',
  ...props
}: FormikFormSelectProps) => {
  const [field, meta, helpers] = useField<FieldValue>(name)

  const normalizedOptions: Option[] = options.map((option) =>
    typeof option === 'string' ? { label: option, value: option } : option,
  )

  const selectedValue = typeof field.value === 'string' ? field.value : field.value?.value

  const selectedOption =
    normalizedOptions.find((option) => option.value === selectedValue) ?? null

  return (
    <Dropdown<Option>
      {...props}
      options={normalizedOptions}
      value={selectedOption}
      onChange={(option) => {
        const value: FieldValue = storeAs === 'object' ? option : (option?.value ?? '')

        helpers.setValue(value)
        onChange?.(option)
      }}
      error={meta.touched ? meta.error : undefined}
    />
  )
}

export default FormikFormSelect
