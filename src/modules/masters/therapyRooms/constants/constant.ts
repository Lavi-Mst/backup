import { GeneralInfoIcon } from '@/assets/index'

export const steps = [
  { id: 'agency', label: 'Therapy Room Information', icons: GeneralInfoIcon },
]

export const NoDataContent = [
  {
    heading: 'Create therapies',
    subHeading: 'Create your first therapy to start managing treatment programs.',
  },
  {
    heading: 'Configure sessions',
    subHeading: 'Create your first therapy to start managing treatment programs.',
  },
  {
    heading: 'Organize categories',
    subHeading: 'Create your first therapy to start managing treatment programs.',
  },
  {
    heading: 'Manage therapy status',
    subHeading: 'Create your first therapy to start managing treatment programs.',
  },
]

export const filterOptions = [
  { label: 'Active', value: 'active', group: 'status' },
  { label: 'Inactive', value: 'inactive', group: 'status' },
  { label: 'Archive', value: 'archive', group: 'archive' },
  { label: 'UnArchive', value: 'unarchive', group: 'archive' },
]
