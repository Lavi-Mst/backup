import { useEffect, useState } from 'react'
import { useDebounce } from './useDebounce'
import { useAppDispatch } from './hook'
import { fetchPlaceSuggestions } from '@/modules/masters/location/features/location.thunk'
import type {
  Suggestion,
  UseAddressSearchProps,
} from '@/modules/masters/location/types/location.type'

const useAddressSearch = ({ searchValue, delay }: UseAddressSearchProps) => {
  const debounceSearch = useDebounce(searchValue, delay)

  const [showList, setShowList] = useState(false)

  const dispatch = useAppDispatch()

  const [fetchAddressList, setFetchAddressList] = useState<Suggestion[]>([])

  useEffect(() => {
    const searchLocation = async () => {
      if (!debounceSearch) {
        setShowList(false)
        return
      }

      try {
        const data = await dispatch(
          fetchPlaceSuggestions({ searchText: debounceSearch }),
        ).unwrap()
        setFetchAddressList(data.suggestions ?? [])
        setShowList(true)
      } catch (error) {
        console.error(error)
        setFetchAddressList([])
        setShowList(false)
      }
    }

    searchLocation()
  }, [debounceSearch, dispatch])

  return {
    debounceSearch,
    fetchAddressList,
    showList,
    setShowList,
  }
}

export default useAddressSearch
