import { useController, useFormContext } from 'react-hook-form'
import Dropdown from '@/shared/ui/dropdown_/Dropdown'

type Props = {
  name: string
} & Omit<React.ComponentProps<typeof Dropdown>, 'value' | 'onChange'>

const FormDropdown = ({ name, ...props }: Props) => {
  const { control } = useFormContext()

  const {
    field,
    fieldState: { error },
  } = useController({ name, control })

  return (
    <Dropdown
      {...props}
      value={field.value}
      onChange={field.onChange}
      error={error?.message}
    />
  )
}

export default FormDropdown
