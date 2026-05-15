export interface OtpResponseI {
  user: {
    id: string
    isFirstLogin: boolean
    firstName: string
    lastName: string
    image?: string
  }
  role: RoleI
  token: string
  refreshToken: string
}

export interface OtpPayload {
  otp: string
  token?: string
}

export interface RoleI {
  roleId: string
  roleName: string
  isActive: boolean
  permissions: ModulePermissionI[]
}

export interface ModulePermissionI {
  id: string
  moduleName: string
  screens: ScreenPermissionI[]
}

export interface ScreenPermissionI {
  id: string
  screenName: string
  actions: ActionPermissionI[]
}

export interface ActionPermissionI {
  id: string
  actionName: string
}
