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
} as const
