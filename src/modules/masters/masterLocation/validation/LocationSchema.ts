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
    .max(LENGTH_CONSTANT.LIMIT.DESCRIPTION, "Description is invalid"),


  ext: Yup.string()
    .matches(/^\d*$/, "Extension is invalid"),

  phoneNo: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]{10,15}$/, "Phone number is invalid"),

  startTime: Yup.string()
    .required("Start time is required"),

  endTime: Yup.string()
    .required("End time is required")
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
      /^[A-Za-z0-9-]+$/,
      "Tax ID is invalid"
    )
    .max(30, "Tax ID is invalid"),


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

  facilityAddressApt: Yup.string().required(
    "Apartment/Suite is required"
  ),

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
})]
export const stepFields = [
  ['facilityId', 'facilityNpiNumber', 'facilityName', 'facilityAddress', 'facilityAddressApt', 'facilityCountryId', 'facilityCity', 'facilityStateId', 'facilityZipCode']
  ,[
    'endTime',
    'description',
    'ext',
    'phoneNo',
    'startTime',
    'taxId',
  ],
  []
]