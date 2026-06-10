export interface MasterTherapyStateI {
  therapyList: any
  loading: boolean
  hasFetched: boolean
  error: string | null
}



export interface FormValues {
  taxonomyCodeId: string
  taxonomyCodeOther?: string
  isActive:boolean
  description:string
  name:string
  taxonomyCodeLabel?:string
}



export const initialValues: FormValues = {
  taxonomyCodeId: "",
  taxonomyCodeOther: "",
  isActive:true,
  description:"",
  name:"",
  taxonomyCodeLabel:""
}