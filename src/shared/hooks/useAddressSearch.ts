import { useEffect, useState } from "react"
import { useDebounce } from "./useDebounce"


interface useAddressSearchProp {
    searchValue: string
    delay: number
}
interface PlacePredictionItem {
    placePrediction: PlacePrediction;
}

const dummyAddresses: PlacePrediction[] = [
    {
        place: "New York, NY, USA",
        placeId: "place_1",
        text: {
            text: "New York, NY, USA",
            matches: [{ endOffset: 3 }],
        },
        structuredFormat: {
            mainText: {
                text: "New York",
                matches: [{ endOffset: 3 }],
            },
            secondaryText: {
                text: "NY, USA",
            },
        },
        types: ["locality"],
    },
    {
        place: "Los Angeles, CA, USA",
        placeId: "place_2",
        text: {
            text: "Los Angeles, CA, USA",
            matches: [{ endOffset: 3 }],
        },
        structuredFormat: {
            mainText: {
                text: "Los Angeles",
                matches: [{ endOffset: 3 }],
            },
            secondaryText: {
                text: "CA, USA",
            },
        },
        types: ["locality"],
    },
];
export interface PlacePrediction {
    place: string;
    placeId: string;
    text: {
        text: string;
        matches: Match[];
    };
    structuredFormat: {
        mainText: {
            text: string;
            matches: Match[];
        };
        secondaryText: {
            text: string;
        };
    };
    types: string[];
}

export interface Match {
    endOffset: number;
}

const useAddressSearch = ({ searchValue, delay }: useAddressSearchProp) => {
    const debounceSearch = useDebounce(searchValue, delay)
    const [showList, setShowList] = useState<boolean>(false);

    const [fetchAddressList, setFetchAddressList] = useState<unknown>([])
    useEffect(() => {
        const searchLocation = async () => {
            if (!debounceSearch) return setShowList(false)
            setFetchAddressList(dummyAddresses);
            setShowList(true);
        };

        searchLocation();
    }, [debounceSearch]);

    return { debounceSearch, fetchAddressList, showList }
}

export default useAddressSearch
