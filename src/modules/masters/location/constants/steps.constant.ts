import { BillingProviderIcon, FacilityIcon, GeneralInfoIcon } from '@/assets/index'

export const steps = [
  { id: 'agency', label: 'General Office Information', icons: GeneralInfoIcon },
  {
    id: 'admin',
    label: 'Facility Service Location Information / Box 32',
    icons: FacilityIcon,
  },
  {
    id: 'admins',
    label: 'Billing Provider Information / Box33',
    icons: BillingProviderIcon,
  },
]

export const locationFilterOptions = [
  { label: 'Active', value: 'active', group: 'status' },
  { label: 'Inactive', value: 'inactive', group: 'status' },
  { label: 'Archive', value: 'archive', group: 'archive' },
  { label: 'UnArchive', value: 'unarchive', group: 'archive' },
]
