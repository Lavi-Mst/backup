
import * as Yup from "yup";

export const stepSchemas = [
  Yup.object().shape({
    taxonomyCodeId: Yup.object({
      id: Yup.string().required(),
      label: Yup.string().required(),
    })
      .nullable()
      .required("Taxonomy Code ID is required"),

    taxonomyCodeOther: Yup.string().when(
      ["taxonomyCodeId"],
      ([taxonomyCodeId]: any[], schema) => {
        const isOther = taxonomyCodeId?.label
          ?.trim()
          ?.toLowerCase()
          ?.includes("other");

        return isOther
          ? schema.required("Billing Provider Taxonomy Code is required")
          : schema.notRequired();
      }
    ),

    name: Yup.string().required("Please enter Therapy Name"),
    description: Yup.string().nullable(),
    isActive: Yup.boolean().nullable(),

  })]

export const stepFields = [
  ['taxonomyCodeId', 'taxonomyCodeOther', 'name', 'description', 'isActive']
]