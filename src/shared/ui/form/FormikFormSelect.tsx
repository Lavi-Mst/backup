import { useField } from 'formik'
import Dropdown from '@/shared/ui/dropdown/Dropdown'

type Option = {
  label: string
  value: string | boolean
}

interface FormikFormSelectProps {
  name: string
  label?: string
  className?: string
  options: Option[]
  Required?: boolean
  placeholder?: string
  onChange?: (option: Option | null) => void;
}

const FormikFormSelect = ({ name, options,onChange, ...props }: FormikFormSelectProps) => {
  const [field, meta, helpers] = useField<string | boolean>(name)


  const selectedOption = options.find((option) => option.value === field.value) ?? null

  return (
    <Dropdown<Option>
      {...props}
      options={options}
      value={selectedOption}
      onChange={(option) => {
        helpers.setValue(option?.value ?? '')
        onChange?.(option);
      }}
      error={meta.touched ? meta.error : undefined}
    />
  )
}

export default FormikFormSelect
