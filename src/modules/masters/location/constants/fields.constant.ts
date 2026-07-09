export const LOCATION_FIELDS = {
  ID: {
    name: 'id',
    label: 'ID',
  },
  NAME: {
    name: 'name',
    label: 'Location Name',
    validationMsg: 'Please enter location name',
    required: true,
  },
  TAX_ID: {
    name: 'taxId',
    label: 'Tax ID',
    validationMsg: 'Please enter billing tax id',
    required: true,
  },
  PHONE: {
    name: 'phoneNo',
    label: 'Phone Number',
    validationMsg: 'Please enter phone number',
    required: true,
  },
  EXT: {
    name: 'ext',
    label: 'Ext.',
  },
  START_TIME: {
    name: 'startTime',
    label: 'Start Time',
  },
  END_TIME: {
    name: 'endTime',
    label: 'End Time',
  },
  DESCRIPTION: {
    name: 'description',
    label: 'Description',
  },

  // step-2
  FACILITY_ID: {
    name: 'facilityId',
    label: 'Facility Type',
    validationMsg: 'Please enter facility id',
    required: true,
  },

  FACILITY_NAME: {
    name: 'facilityName',
    label: 'Facility Name',
    validationMsg: 'Please enter facility name',
    required: true,
  },
  FACILITY_NPI_NUMBER: {
    name: 'facilityNpiNumber',
    label: 'Facility NPI Number',
    validationMsg: 'Please enter facility npi number',
    required: true,
  },
  FACILITY_ADDRESS: {
    name: 'facilityAddress',
    label: 'Facility Address',
    validationMsg: 'Please enter facility address',
    required: true,
  },
  FACILITY_ADDRESS_APT: {
    name: 'facilityAddressApt',
    label: 'Facility Address Apt/Suite',
  },
  FACILITY_COUNTRY_ID: {
    name: 'facilityCountryId',
    label: 'Facility Country',
    validationMsg: 'Please select facility country',
    required: true,
  },
  FACILITY_CITY: {
    name: 'facilityCity',
    label: 'Facility City',
    validationMsg: 'Please enter facility city',
    required: true,
  },
  FACILITY_STATE_ID: {
    name: 'facilityStateId',
    label: 'Facility State',
    validationMsg: 'Please select facility state',
    required: true,
  },
  FACILITY_ZIP_CODE: {
    name: 'facilityZipCode',
    label: 'Facility Zip Code',
    validationMsg: 'Please enter facility zip code',
    required: true,
  },

  // step-3
  TAXONOMY_CODE_ID: {
    name: 'taxonomyCodeId',
    label: 'Taxonomy Code',
    required: true,
  },
  TAXONOMY_CODE: {
    name: 'taxonomyCode',
    label: 'Taxonomy Code',
  },
  BILLING_PROVIDER_TAXONOMY_CODE: {
    name: 'billingProviderTaxonomyCode',
    label: 'Billing Provider Taxonomy Code',
    required: true,
  },

  BILLING_PROVIDER_NAME: {
    name: 'billingProviderName',
    label: 'Billing Provider Name',
    validationMsg: 'Please enter billing provider name',
  },
  BILLING_NPI_NUMBER: {
    name: 'billingNpiNumber',
    label: 'Billing NPI Number',
    validationMsg: 'Please enter billing npi number',
  },
  BILLING_ADDRESS: {
    name: 'billingAddress',
    label: 'Billing Address',
    validationMsg: 'Please enter billing address',
  },
  BILLING_ADDRESS_APT: {
    name: 'billingAddressApt',
    label: 'Billing Address Apt/Suite',
  },
  BILLING_COUNTRY_ID: {
    name: 'billingCountryId',
    label: 'Billing Country',
    validationMsg: 'Please select billing country',
  },
  BILLING_CITY: {
    name: 'billingCity',
    label: 'Billing City',
    validationMsg: 'Please enter billing city',
  },
  BILLING_STATE_ID: {
    name: 'billingStateId',
    label: 'Billing State',
    validationMsg: 'Please select billing state',
  },
  BILLING_ZIP_CODE: {
    name: 'billingZipCode',
    label: 'Billing Zip Code',
    validationMsg: 'Please enter billing zip code',
  },

  COMPLETION_STEP: {
    name: 'completionStep',
    label: 'Completion Step',
  },
  TOTAL_STEPS: {
    name: 'totalSteps',
    label: 'Total Steps',
  },
  IS_ARCHIVED: {
    name: 'isArchived',
    label: 'Is Archived',
  },
} as const
