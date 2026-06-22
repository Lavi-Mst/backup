export const MASTER_THERAPY_ROOMS_PERMISSION = {
  module: 'Master Therapy Rooms',

  screens: {
    LIST: {
      key: 'Therapy Rooms List',

      actions: {
        VIEW: {
          key: 'View',
        },
      },
    },
    ADD: {
      key: 'Add Therapy Rooms',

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
      key: 'Update Therapy Rooms',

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

export const NoDataContent = [
  {
    heading:"Create therapies",
    subHeading:"Create your first therapy to start managing treatment programs."
  },
  {
    heading:"Configure sessions",
    subHeading:"Create your first therapy to start managing treatment programs."
  },
  {
    heading:"Organize categories",
    subHeading:"Create your first therapy to start managing treatment programs."
  },
  {
    heading:"Manage therapy status",
    subHeading:"Create your first therapy to start managing treatment programs."
  }
]
