export const MASTER_ROLE_PERMISSION = {
  module: 'Master Role',

  screens: {
    LIST: {
      key: 'Role List',

      actions: {
        VIEW: {
          key: 'View',
        },
      },
    },
    ADD: {
      key: 'Add Role',

      actions: {
        VIEW: {
          key: 'View',
        },
        SUBMIT: {
          key: 'Submit',
        },
      },
    },
    EDIT: {
      key: 'Update Role',

      actions: {
        VIEW: {
          key: 'View',
        },
        SUBMIT: {
          key: 'Update Role',
        },
      },
    },
  },
} as const
