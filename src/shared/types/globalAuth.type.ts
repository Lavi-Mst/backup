export interface OtpResponseI {
  user: {
    id: string
    firstLogin: boolean
    role: RoleI
    name: string
  }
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
  permission: ModulePermissionI[]
}

export interface ModulePermissionI {
  id: string
  moduleName: string
  screens: ScreenPermissionI[]
}

export interface ScreenPermissionI {
  id: string
  screenName: string
  action: ActionPermissionI[]
}

export interface ActionPermissionI {
  id: string
  actionName: string
}
