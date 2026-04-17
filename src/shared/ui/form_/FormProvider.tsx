import {
  useForm,
  FormProvider as RHFProvider,
  type UseFormProps,
  type FieldValues,
  type UseFormReturn,
} from 'react-hook-form'

type Props<T extends FieldValues> = {
  children: (methods: UseFormReturn<T>) => React.ReactNode
  onSubmit: (data: T) => void
  options?: UseFormProps<T>
}

function FormProvider<T extends FieldValues>({ children, onSubmit, options }: Props<T>) {
  const methods = useForm<T>({
    mode: 'onChange',
    ...options,
  })

  return (
    <RHFProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>{children(methods)}</form>
    </RHFProvider>
  )
}

export default FormProvider
