export const ROUTES = {
  LOGIN: {
    path: '/login',
    isPrivate: false,
  },
  REST_PASSWORD: {
    path: '/reset-password',
    isPrivate: false,
  },
  DASHBOARD: {
    path: '/dashboard',
    isPrivate: true,
    permissions: ['VIEW_DASHBOARD'],
  },
  MANAGE_AGENCY: {
    path: '/manage-agency',
    isPrivate: true,
    permissions: ['MANAGE_AGENCY'],
  },
} as const
