import { useEffect, useRef, useState } from "react";
import { useDebounce } from "./useDebounce";
import { useAppDispatch } from "./hook";
import { fetchPlaceSuggestions } from "@/modules/masters/masterLocation/features/masterLocation.thunk";
import type { Suggestion, UseAddressSearchProps } from "@/modules/masters/masterLocation/types/masterLocation.type";


const useAddressSearch = ({
  searchValue,
  delay
}: UseAddressSearchProps) => {
  const debounceSearch = useDebounce(searchValue, delay);

  const [showList, setShowList] = useState(false);
  const lastSearchRef = useRef<string>("");
  const dispatch = useAppDispatch();


  const [fetchAddressList, setFetchAddressList] = useState<Suggestion[]>([]);

  useEffect(() => {
      
    const searchLocation = async () => {

      if (!debounceSearch) {
        setShowList(false);
        return;
      }
      if (lastSearchRef.current === debounceSearch) {
      return;
    }

    lastSearchRef.current = debounceSearch;

      try {
        const data = await dispatch(
          fetchPlaceSuggestions({searchText:debounceSearch})
        ).unwrap();
        setFetchAddressList(data.suggestions ?? []);
        setShowList(true);
      } catch (error) {
        console.error(error);
        setFetchAddressList([]);
        setShowList(false);
      }
    };

    searchLocation();
  }, [debounceSearch, dispatch,searchValue]);

  return {
    debounceSearch,
    fetchAddressList,
    showList,
    setShowList,
    
  };
};

export default useAddressSearch;