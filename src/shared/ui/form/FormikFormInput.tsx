import { useField, useFormikContext } from 'formik'
import { Input } from '@/shared'

interface FormStatus {
  existingErrors?: Record<string, string>
}

type Props = {
  name: string
  label?: string
  onChange?: (value: string) => void
} & Omit<React.ComponentProps<typeof Input>, 'value' | 'onChange'>
const FormikFormInput = ({ name, onChange, ...props }: Props) => {
  const [field, meta, helpers] = useField(name)
  const { status } = useFormikContext()

  const formStatus = (status as FormStatus) ?? {}
  const asyncError = formStatus.existingErrors?.[name]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    helpers.setValue(value)
    onChange?.(value)
  }

  return (
    <Input
      {...props}
      name={field.name}
      value={field.value ?? ''}
      onChange={handleChange}
      onBlur={() => helpers.setTouched(true)}
      error={meta.touched ? meta.error || asyncError || '' : ''}
    />
  )
}
export default FormikFormInput
