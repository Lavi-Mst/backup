export const ROLE_FIELDS = {
  ID: {
    name: 'id',
    label: 'ID',
  },
  NAME: {
    name: 'name',
    label: 'Name',
    validationMsg: 'Please enter Role Name',
    required: true,
  },
  DESCRIPTION: {
    name: 'description',
    label: 'Description',
    required: false,
  },
  IS_ACTIVE: {
    name: 'isActive',
    label: 'Is Active',
    required: true,
  },
  ARCHIVED: {
    name: 'isArchived',
    label: 'Archived',
  },
  ACTIONS: {
    name: 'actionIds',
    nameRes: 'actions',
    label: 'Actions',
    required: true,
  },

  BTN_TEXT: {
    ADD: 'Submit',
  },
} as const
