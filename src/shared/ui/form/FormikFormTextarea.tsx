import { useField } from 'formik'
import Textarea from '../input/TextArea'

type Props = {
  name: string
  label?: string
} & Omit<React.ComponentProps<typeof Textarea>, 'value' | 'onChange'>

const FormikFormTextarea = ({ name, ...props }: Props) => {
  const [field, meta, helpers] = useField(name)

  return (
    <Textarea
      {...props}
      name={field.name}
      value={field.value ?? ''}
      onChange={(e) => helpers.setValue(e.target.value)}
      onBlur={() => helpers.setTouched(true)}
      error={meta.touched && meta.error ? meta.error : ''}
    />
  )
}

export default FormikFormTextarea