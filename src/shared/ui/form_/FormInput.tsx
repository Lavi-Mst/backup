import { useFormContext } from 'react-hook-form'
import Input from '@/shared/ui/input_/Input'

type Props = {
  name: string
  label?: string
} & Omit<React.ComponentProps<typeof Input>, 'value' | 'onChange'>

const FormInput = ({ name, ...props }: Props) => {
  const {
    register,
    formState: { errors },
  } = useFormContext()

  return <Input {...register(name)} {...props} error={errors[name]?.message as string} />
}

export default FormInput
