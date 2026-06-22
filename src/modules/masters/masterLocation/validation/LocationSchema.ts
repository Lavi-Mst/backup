import { LENGTH_CONSTANT } from "@/shared/constants/length_constant";

import * as Yup from "yup";



const convertToMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};
export const stepSchemas = [
  Yup.object({
    description: Yup.string()
      .trim()
      .max(LENGTH_CONSTANT.LIMIT.DESCRIPTION, ""),


    ext: Yup.string()
      .matches(/^\d*$/, "Extension is invalid")
      .max(LENGTH_CONSTANT.LIMIT.EXT, ""),

    name: Yup.string().required("Please enter location name"),

    phoneNo: Yup.string()
      .required("Please enter phone numbed")
      .matches(/^[0-9]{10,15}$/, "Phone number is invalid"),

    startTime: Yup.string(),

    endTime: Yup.string()

      .test(
        "is-after-start",
        "End time must be after start time",
        function (value) {
          const { startTime } = this.parent;

          if (!startTime || !value) return true;

          return (
            convertToMinutes(value) >
            convertToMinutes(startTime)
          );
        }
      )
      .test(
        "minimum-gap",
        "Minimum 30 minutes required",
        function (value) {
          const { startTime } = this.parent;

          if (!startTime || !value) return true;

          const diff =
            convertToMinutes(value) -
            convertToMinutes(startTime);

          return diff >= 30;
        }
      ),

    taxId: Yup.string()
      .matches(
        /^[0-9-]+$/,
        "Tax ID is invalid"
      )
      .max(LENGTH_CONSTANT.LIMIT.TAX_ID, "Tax ID is invalid")
      .required("Please enter billing tax id"),


  }),

  Yup.object({
    facilityId: Yup.string().required("Facility is required"),

    facilityNpiNumber: Yup.string().required(
      "Facility NPI Number is required"
    ),

    facilityName: Yup.string().required(
      "Facility Name is required"
    ),

    facilityAddress: Yup.string().required(
      "Facility Address is required"
    ),

    facilityAddressApt: Yup.string(),

    facilityCountryId: Yup.string().required(
      "Country is required"
    ),

    facilityCity: Yup.string().required(
      "City is required"
    ),

    facilityStateId: Yup.string().required(
      "State is required"
    ),

    facilityZipCode: Yup.string().required(
      "Zip Code is required"
    ),
  }),


  Yup.object().shape({
    taxonomyCodeId: Yup.object({
          id: Yup.string().required(),
          label: Yup.string().required(),
        })
          .nullable()
          .required("Taxonomy Code ID is required"),
    
    billingCodeLabel: Yup.string(),

    billingProviderTaxonomyCode: Yup.string().when(
      ["billingCodeLabel"],
      ([billingCodeLabel], schema) => {
        const isOther =
          billingCodeLabel?.trim()?.toLowerCase() === "other";

        return isOther
          ? schema.required(
            "Billing Provider Taxonomy Code is required"
          )
          : schema.notRequired();
      }
    ),

    billingNpiNumber: Yup.string().nullable(),
    billingProviderName: Yup.string().nullable(),
    billingAddress: Yup.string().nullable(),
    billingAddressApt: Yup.string().nullable(),
    billingCountryId: Yup.string().nullable(),
    billingStateId: Yup.string().nullable(),
    billingCity: Yup.string().nullable(),
    billingZipCode: Yup.string().nullable(),
  })]
export const stepFields = [
  [
    'endTime',
    'description',
    'ext',
    'phoneNo',
    'startTime',
    'name',
    'taxId',
  ],
  ['facilityId', 'facilityNpiNumber', 'facilityName', 'facilityAddress', 'facilityAddressApt', 'facilityCountryId', 'facilityCity', 'facilityStateId', 'facilityZipCode'],
  ['taxonomyCodeId', 'billingProviderTaxonomyCode', 'billingNpiNumber', 'billingProviderName', 'billingAddress', 'billingAddressApt', 'billingCountryId', 'billingStateId', 'billingCity', 'billingZipCode', 'billingCodeLabel']
]