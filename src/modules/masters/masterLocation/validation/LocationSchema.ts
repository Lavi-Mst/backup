import * as Yup from 'yup'

export const stepSchemas = [
  Yup.object({
    name: Yup.string()
      .required('Name is required'),

    agencyUsername: Yup.string()
      .required('Agency username is required'),

    description: Yup.string()
      .nullable(),

    lineOne: Yup.string()
      .required('Address line 1 is required'),

    lineTwo: Yup.string()
      .nullable(),

    city: Yup.string()
      .required('City is required'),

    zipCode: Yup.string()
      .required('Zip code is required'),

    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),

    phoneNumber: Yup.string()
      .required('Phone number is required'),

    fax: Yup.string()
      .nullable(),

    isActive: Yup.boolean()
      .required('Status is required'),
  }),
]
export const stepFields = [
  [
    'name',
    'agencyUsername',
    'description',
    'lineOne',
    'lineTwo',
    'city',
    'zipCode',
    'email',
    'phoneNumber',
    'fax',
    'isActive',
  ],]