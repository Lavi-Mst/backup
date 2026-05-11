import { useFormContext } from 'react-hook-form'
import Select from '@/shared/ui/select/Select'

type Props = {
  name: string
  label?: string
  options: { label: string; value: string | number }[]
} & Omit<React.ComponentProps<typeof Select>, 'value' | 'onChange'>

const FormSelect = ({ name, ...props }: Props) => {
  const {
    register,
    formState: { errors },
  } = useFormContext()

  return <Select {...register(name)} {...props} error={errors[name]?.message as string} />
}

export default FormSelect
