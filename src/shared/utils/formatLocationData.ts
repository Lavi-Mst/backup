import type {
  NestedAddress,
  PlaceDetailsResponse,
} from '@/modules/masters/location/types/location.type'

type FormattedDataProp = {
  data: PlaceDetailsResponse
}

const formatLocationData = ({ data }: FormattedDataProp) => {
  const componentsMap: Record<string, string> = {}

  data?.addressComponents?.forEach((comp: NestedAddress) => {
    comp.types.forEach((type: string) => {
      componentsMap[type] = comp.longText
    })
  })

  return componentsMap
}

export default formatLocationData
