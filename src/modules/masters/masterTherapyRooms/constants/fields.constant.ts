export const THERAPY_ROOM_FIELDS = {
  ID: {
    name: 'id',
    label: 'ID',
  },
  NAME: {
    name: 'name',
    label: 'Name',
    validationMsg: 'Please enter Room Name',
    required: true,
  },
  CAPACITY: {
    name: 'capacity',
    label: 'Capacity',
    validationMsg: 'Please enter Room Capacity',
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
  IS_ARCHIVED: {
    name: 'isArchived',
    label: 'Is Archived',
  },
  BTN_TEXT: {
    ADD: 'Submit',
  },
} as const


