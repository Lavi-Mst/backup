// import { useEffect } from 'react'
// import { useFormikContext } from 'formik'
// import { useAppDispatch, useDebounce, useOpen } from '@/shared'
// import { existingFieldThunk } from '@/app/feature/app.thunk'

// interface UseExistingFieldValidationProps<T> {
//   enabled: boolean
//   module: string
//   field: string
//   formikField: keyof T
//   value: string
//   initialValue?: string
//   isEdit?: boolean
//   label?: string
// }

// export const useExistingFieldValidation = <T extends object>({
//   enabled,
//   module,
//   field,
//   formikField,
//   value,
//   initialValue = '',
//   isEdit = false,
//   label,
// }: UseExistingFieldValidationProps<T>) => {
//   const dispatch = useAppDispatch()
//   const { setFieldError, setFieldTouched } = useFormikContext<T>()
//   const debouncedValue = useDebounce(value.trim(), 500)
//   const {
//     isOpen: checking,
//     openModal: startChecking,
//     closeModal: stopChecking,
//   } = useOpen()
//   useEffect(() => {
//     if (!enabled) {
//       return
//     }

//     if (!debouncedValue) {
//       setFieldError(formikField as string, undefined)
//       return
//     }

//     // Skip validation if value didn't change in edit mode
//     if (isEdit && debouncedValue.toLowerCase() === initialValue.trim().toLowerCase()) {
//       setFieldError(formikField as string, undefined)
//       return
//     }

//     let ignore = false

//     const checkExisting = async () => {
//       try {
//         startChecking()

//         const res = await dispatch(
//           existingFieldThunk({
//             module,
//             field,
//             value: debouncedValue,
//           }),
//         ).unwrap()

//         if (ignore) return

//         if (res.data.exists) {
//           setFieldTouched(formikField as string, true, false)
//           setFieldError(formikField as string, `${label ?? field} already exists`)
//         } else {
//           setFieldError(formikField as string, undefined)
//         }
//       } finally {
//         if (!ignore) {
//           stopChecking()
//         }
//       }
//     }

//     checkExisting()

//     return () => {
//       ignore = true
//     }
//   }, [
//     debouncedValue,
//     module,
//     field,
//     isEdit,
//     initialValue,
//     dispatch,
//     formikField,
//     label,
//     setFieldError,
//     setFieldTouched,
//   ])

//   return { checking }
// }

import { useEffect } from 'react'
import { useFormikContext } from 'formik'
import { useAppDispatch, useDebounce, useOpen } from '@/shared'
import { existingFieldThunk } from '@/app/feature/app.thunk'

interface UseExistingFieldValidationProps<T> {
  enabled: boolean
  module: string
  field: string
  formikField: keyof T
  value: string
  initialValue?: string
  isEdit?: boolean
  label?: string
}

interface FormStatus {
  existingErrors?: Record<string, string>
}

export const useExistingFieldValidation = <T extends object>({
  enabled,
  module,
  field,
  formikField,
  value,
  initialValue = '',
  isEdit = false,
  label,
}: UseExistingFieldValidationProps<T>) => {
  const dispatch = useAppDispatch()

  const { setFieldTouched, status, setStatus } = useFormikContext<T>()

  const debouncedValue = useDebounce(value.trim(), 500)

  const {
    isOpen: checking,
    openModal: startChecking,
    closeModal: stopChecking,
  } = useOpen()

  useEffect(() => {
    if (!enabled) return

    const fieldName = formikField as string

    const formStatus = (status as FormStatus) ?? {}

    const clearExistingError = () => {
      const existingErrors = {
        ...(formStatus.existingErrors ?? {}),
      }

      delete existingErrors[fieldName]

      setStatus({
        ...formStatus,
        existingErrors,
      })
    }

    if (!debouncedValue) {
      clearExistingError()
      return
    }

    if (isEdit && debouncedValue.toLowerCase() === initialValue.trim().toLowerCase()) {
      clearExistingError()
      return
    }

    let ignore = false

    const checkExisting = async () => {
      try {
        startChecking()

        const res = await dispatch(
          existingFieldThunk({
            module,
            field,
            value: debouncedValue,
          }),
        ).unwrap()

        if (ignore) return

        const existingErrors = {
          ...(formStatus.existingErrors ?? {}),
        }

        if (res.data.exists) {
          existingErrors[fieldName] = `${label ?? field} already exists`

          setFieldTouched(fieldName, true, false)
        } else {
          delete existingErrors[fieldName]
        }

        setStatus({
          ...formStatus,
          existingErrors,
        })
      } finally {
        if (!ignore) {
          stopChecking()
        }
      }
    }

    checkExisting()

    return () => {
      ignore = true
    }
  }, [
    enabled,
    debouncedValue,
    module,
    field,
    formikField,
    initialValue,
    isEdit,
    label,
    dispatch,
    setFieldTouched,
    setStatus,
  ])

  return {
    checking,
  }
}
