import { LENGTH_CONSTANT } from "@/shared/constants/length_constant"
import Button from "@/shared/ui/button/Button"
import FormikFormInput from "@/shared/ui/form/FormikFormInput"
import FormikFormSelect from "@/shared/ui/form/FormikFormSelect"
import { useFormikContext } from "formik"
import type { FormValues, Suggestion } from "../../../types/masterLocation.type"
import { memo, useEffect } from "react"
import PageHeader from "@/shared/components/pageHeader/PageHeader"
import { useAppDispatch, useAppSelector } from "@/shared/hooks/hook"
import { getAllDropDownListThunk, } from "../../../features/masterLocation.thunk"




type SelectedPlace = {
    item: Suggestion;
    type: "facility" | "taxonomy";
};

interface FacilityServiceLocationInformationProps {
    onNext: () => void
    onPrev: () => void
    fetchAddressList: Suggestion[]
    showList: boolean
    onSelectPlace: (data: SelectedPlace) => Promise<void>;
    setLocationSearchTerm: (arg: string) => void

}

const FacilityServiceLocationInformation = ({
    onNext,
    onPrev,
    fetchAddressList,
    showList,
    onSelectPlace,


    setLocationSearchTerm
}: FacilityServiceLocationInformationProps) => {

    const dispatch = useAppDispatch()
    const { isValid, isSubmitting } = useFormikContext<FormValues>()
    const { state, country, facility } = useAppSelector((state) => state?.masterLocation?.dropdownList) || {}

    useEffect(() => {
        dispatch(getAllDropDownListThunk({ fields: "state,country,facility" }))

    }, [dispatch])
    return (
        <div className=" relative space-y-3 md:px-14">
            <div className="flex items-center gap-2">
                <PageHeader
                    title=' Facility Service Location Information / Box 32'
                    isToolTip={true}
                    tooltipText=""
                />
            </div>

            {/* Facility Type + NPI */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <FormikFormSelect
                    name="facilityId"
                    label="Facility type"
                    Required
                    placeholder="Select Facility type"
                    className="h-8 !rounded-full"
                    options={facility?.map((item: any) => ({
                        label: item.title,
                        value: item.id,
                    })) || []}
                />

                <FormikFormInput
                    name="facilityNpiNumber"
                    label="Facility NPI Number"
                    trim
                    Required
                    filterType="number"
                    maxLength={LENGTH_CONSTANT.LIMIT.NPI_NO}
                    className="h-8 !rounded-full"
                    placeholder="Enter"
                />
            </div>
            {/* Facility Name */}
            <FormikFormInput
                name="facilityName"
                label="Facility Name"
                trim
                Required
                toolTip={"(Name of Business)"}
                maxLength={LENGTH_CONSTANT.LIMIT.FACILITY_NAME}
                className="h-8 !rounded-full"
                placeholder="Enter Facility Name"
            />

            {/* Location */}
            <FormikFormInput
                name="facilityAddress"
                label="Location"
                trim
                Required
                maxLength={LENGTH_CONSTANT.LIMIT.MAX_ADDRESS}
                className="h-8 !rounded-full"
                placeholder="Enter Location"
                onChange={(value) => setLocationSearchTerm(value)}
            />
            {showList && (
                <div className="absolute z-40 rounded-md border bg-white shadow-lg">
                    {fetchAddressList?.map((item, index) => (
                        <button
                            key={index}
                            type="button"
                            className="w-full border-b px-4 py-3 text-left hover:bg-gray-100 last:border-b-0"
                            onClick={() =>
                                onSelectPlace({
                                    item,
                                    type: "facility",
                                })
                            }>
                            {item.placePrediction.text.text}

                        </button>
                    ))}
                </div>
            )}



            {/* Apt  */}
            <div className=" grid grid-cols-1 lg:grid-cols-2 gap-5">
                <FormikFormInput
                    name="facilityAddressApt"
                    label="Apt/Unit"
                    trim
                    maxLength={LENGTH_CONSTANT.LIMIT.MAX_APT_UNIT}
                    className="h-8 !rounded-full"
                    placeholder="Enter Apt/Unit"
                />
                {/* Country */}
                <FormikFormSelect
                    name="facilityCountryId"
                    label="Country"
                    Required
                    placeholder="Select Country"
                    className="h-8 !rounded-full"
                    options={country?.map((state: any) => ({
                        label: state.title,
                        value: state.id,
                    })) || []}
                />

            </div>

            {/* City + State + ZIP */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <FormikFormInput
                    name="facilityCity"
                    label="City"
                    trim
                    Required
                    className="h-8 !rounded-full"
                    maxLength={LENGTH_CONSTANT.LIMIT.MAX_CITY}
                    placeholder="Enter City"
                />

                <FormikFormSelect
                    name="facilityStateId"
                    label="State"
                    placeholder="Select State"
                    Required
                    className="h-8 !rounded-full"
                    options={state?.map((state: any) => ({
                        label: state.title,
                        value: state.id,
                    })) || []}
                />

                <FormikFormInput
                    name="facilityZipCode"
                    label="ZIP Code"
                    trim
                    Required
                    filterType="number"
                    maxLength={LENGTH_CONSTANT.LIMIT.ZIP_CODE}
                    className="h-8 !rounded-full"
                    placeholder="Enter Zip Code"
                />
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-between md:justify-end gap-3 pt-6">
                <Button
                    onClick={onPrev}
                    disabled={!isValid && isSubmitting}
                    type="button"
                    btnStyle="Secondary"
                    className="h-8 w-full md:w-32"
                    buttonText="Previous"
                />

                <Button
                    onClick={onNext}
                    disabled={!isValid && isSubmitting}
                    type="button"
                    btnStyle="Primary"
                    className="h-8 w-full md:w-[100px]"
                    buttonText="Next"
                />
            </div>
        </div>
    )
}

export default memo(FacilityServiceLocationInformation) 