export const PERMISSIONS = {
  DASHBOARD: {
    MODULE: 'Dashboard',
    SCREEN: {
      DASHBOARD: 'Dashboard',
    },
    ACTION: {
      VIEW: 'VIEW_DASHBOARD',
    },
  },
} as const

export type ModuleType = (typeof PERMISSIONS)[keyof typeof PERMISSIONS]['MODULE']

type ValueOf<T> = T[keyof T]

export type ScreenType = ValueOf<{
  [K in keyof typeof PERMISSIONS]: ValueOf<(typeof PERMISSIONS)[K]['SCREEN']>
}>

export type ActionType = ValueOf<{
  [K in keyof typeof PERMISSIONS]: ValueOf<(typeof PERMISSIONS)[K]['ACTION']>
}>
