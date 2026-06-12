export const MASTER_THERAPY_PERMISSION = {
  module: 'Master Therapy',

  screens: {
    LIST: {
      key: 'Therapy List',

      actions: {
        VIEW: {
          key: 'View',
        },
      },
    },
    ADD: {
      key: 'Add Therapy',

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
      key: 'Update Therapy',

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
