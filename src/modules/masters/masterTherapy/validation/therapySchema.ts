
import * as Yup from "yup";

export const stepSchemas = [
Yup.object().shape({
    taxonomyCodeId: Yup.string()
      .required('Taxonomy Code ID is required'),

    taxonomyCodeOther: Yup.string().when(
      "taxonomyCodeId",
      {
        is: (value?: string) =>
          value?.trim().toLowerCase() === "other",
        then: (schema) =>
          schema.required("Billing Provider Taxonomy Code is required"),
        otherwise: (schema) =>
          schema.notRequired(),
      }
    ),

    name: Yup.string().required("Please enter Therapy Name").nullable(),
    description: Yup.string().nullable(),
    isActive: Yup.boolean().nullable(),
    
  })]

  export const stepFields = [
['taxonomyCodeId', 'taxonomyCodeOther','name','description','isActive']
]