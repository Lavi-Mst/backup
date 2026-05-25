export interface MasterLocationStateI {
  locationList: any
  loading: boolean
  hasFetched: boolean
  error: string | null
}

export interface FormValues {
  // step 1
  taxId: string
  phoneNumber: string
  extension: string
  timeZone: string
  startTime: string
  endTime: string
  location: string
  description: string
}

export const initialValues: FormValues = {
  // step 1
  taxId: '',
  phoneNumber: '',
  extension: '',
  timeZone: '',
  startTime: '',
  endTime: '',
  location: '',
  description: '',
}
