export const MASTER_LOCATION_PERMISSION = {
  module: 'Master Location',

  screens: {
    LIST: {
      key: 'Location List',

      actions: {
        VIEW: {
          key: 'View',
        },
      },
    },
    ADD: {
      key: 'Add Location',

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
      key: 'Edit Location',

      actions: {
        VIEW: {
          key: 'View',
        },
        SUBMIT: {
          key: 'Update',
        },
      },
    },
  },
} as const
