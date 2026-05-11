import { useField } from 'formik'
import Input from '@/shared/ui/input/Input'

type Props = {
  name: string
  label?: string
} & Omit<React.ComponentProps<typeof Input>, 'value' | 'onChange'>
const FormikFormInput = ({ name, ...props }: Props) => {
  const [field, meta, helpers] = useField(name)

  return (
    <Input
      {...props}
      name={field.name}
      value={field.value ?? ''}
      onChange={(e) => helpers.setValue(e.target.value)}
      onBlur={() => helpers.setTouched(true)}
      error={meta.touched && meta.error ? meta.error : ''}
    />
  )
}
export default FormikFormInput
