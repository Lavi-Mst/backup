import { useFormContext } from 'react-hook-form'
import Input from '@/shared/ui/input/Input'

type Props = {
  name: string
  label?: string
} & Omit<React.ComponentProps<typeof Input>, 'value' | 'onChange'>

const FormInput = ({ name, ...props }: Props) => {
  const {
    register,
    formState: { errors },
  } = useFormContext()

  const errorMessage = errors?.[name]?.message as string | undefined

  return <Input {...register(name)} {...props} error={errorMessage} />
}

export default FormInput
