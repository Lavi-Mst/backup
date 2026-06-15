
import * as Yup from "yup";

export const stepSchemas = [
Yup.object().shape({
    taxonomyCodeId: Yup.string().required('Taxonomy Code ID is required'),
    taxonomyCodeLabel: Yup.string(),
     taxonomyCodeOther: Yup.string().when(
          ["taxonomyCodeLabel"],
          ([taxonomyCodeLabel], schema) => {
            
            const isOther =
              taxonomyCodeLabel?.trim()?.toLowerCase() === "other";
    
            return isOther
              ? schema.required(
                "Billing Provider Taxonomy Code is required"
              )
              : schema.notRequired();
          }
        ),


    name: Yup.string().required("Please enter Therapy Name"),
    description: Yup.string().nullable(),
    isActive: Yup.boolean().nullable(),
    
  })]

  export const stepFields = [
['taxonomyCodeId', 'taxonomyCodeOther','name','description','isActive','taxonomyCodeLabel']
]