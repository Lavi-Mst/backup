export const LOCATION_FIELDS = {
    ID: {
        name: 'id',
        label: 'ID',
    },
    NAME: {
        name: 'name',
        label: 'Therapy Name',
        validationMsg: 'Please enter Therapy Name',
        required: true,
    },
    TaxonomyCode: {
        name: 'taxonomyCodeId',
        label: 'Taxonomy Code',
        validationMsg: 'Please enter Taxonomy Code',
        required: true,
        
    },
    TaxonomyCodeOther: {
        name: 'taxonomyCodeOther',
        label: 'Billing Provider Taxonomy Code',
        validationMsg: 'Please enter Billing Provider Taxonomy Code',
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


