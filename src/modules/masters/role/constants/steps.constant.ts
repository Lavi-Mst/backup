import { GeneralInfoIcon } from '@/assets/index'

export const steps = [{ id: 'agency', label: 'Role Permissions', icons: GeneralInfoIcon }]

export const roleFilterOptions = [
  { label: 'Active', value: 'active', group: 'status' },
  { label: 'Inactive', value: 'inactive', group: 'status' },
  { label: 'Archive', value: 'archive', group: 'archive' },
  { label: 'UnArchive', value: 'unarchive', group: 'archive' },
]
