export interface ExitingFieldResponse {
  exists: boolean
}
export interface ExitingFieldPayload {
  module: string
  field: string
  value: string
}
export interface DropDownI {
  dropdownList: dropDownListData | null
}

export interface dropDownListData {
  taxonomyCode: TaxonomyCode[]
  facility: Facility[]
  country: Country[]
  state: State[]
}
export type TaxonomyCode = {
  title: string
  id: string
  code: string
}

interface Facility {
  id: string
  code: string
  title: string
}
interface Country {
  id: string
  code: string
  title: string
}
interface State {
  id: string
  code: string
  title: string
  countryId: string
}
