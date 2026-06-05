import { LENGTH_CONSTANT } from "@/shared/constants/length_constant"
import Button from "@/shared/ui/button/Button"
import FormikFormInput from "@/shared/ui/form/FormikFormInput"
import FormikFormSelect from "@/shared/ui/form/FormikFormSelect"
import { useFormikContext } from "formik"
import type { FormValues, Suggestion } from "../../../types/masterLocation.type"
import { memo, useState } from "react"
import PageHeader from "@/shared/components/pageHeader/PageHeader"
import { useAppDispatch } from "@/shared/hooks/hook"
import { fetchLocationById } from "../../../features/masterLocation.thunk"
interface FacilityServiceLocationInformationProps {
    onNext: () => void
    onPrev: () => void
    setShowList: (arg: boolean) => void
    setFlag: (arg: boolean) => void
    fetchAddressList: Suggestion[]
    showList: boolean
}

const FacilityServiceLocationInformation = ({
    onNext,
    onPrev,
    setShowList,
    setFlag,
    fetchAddressList,
    showList
}: FacilityServiceLocationInformationProps) => {
    const [facilityTypes, setFacilityTypes] = useState([{ name: "aaa", id: "1111" }]);
    const dispatch = useAppDispatch()
    const { isValid, isSubmitting, setFieldValue } = useFormikContext<FormValues>()
    const handleSetSearchPlace = async (value) => {
        const res = await dispatch(fetchLocationById({ placeId: value?.placePrediction?.placeId })).unwrap()
        setFieldValue("facilityAddress", res.formattedAddress)
        setFieldValue("facilityZipCode", res.displayName.text)
        setFlag(false)
        setShowList(false)
    }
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
            <div className="  grid grid-cols-1 lg:grid-cols-2 gap-5">
                <FormikFormSelect
                    name="facilityId"
                    label="Facility type"
                    Required
                    placeholder="Select"
                    className="h-10 !rounded-full"
                    options={facilityTypes?.map((item: any) => ({
                        label: item.name,
                        value: item.id,
                    })) || []}
                />

                <FormikFormInput
                    name="facilityNpiNumber"
                    label="Facility NPI Number"
                    trim
                    Required
                    filterType="number"
                    maxLength={10}
                    className="h-10 !rounded-full"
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
                maxLength={LENGTH_CONSTANT.LIMIT.MAX_NAME}
                className="h-10 !rounded-full"
                placeholder="Enter"
            />

            {/* Location */}


            <FormikFormInput
                name="facilityAddress"
                label="Location"
                trim
                Required
                maxLength={LENGTH_CONSTANT.LIMIT.MAX_ADDRESS}
                className="h-10 !rounded-full"
                placeholder="Enter"
            />
            {showList && (
                <div className="absolute z-10 rounded-md border bg-white shadow-lg">
                    {fetchAddressList?.map((item, index) => (
                        <button
                            key={index}
                            type="button"
                            className="w-full border-b px-4 py-3 text-left hover:bg-gray-100 last:border-b-0"
                            onClick={() => handleSetSearchPlace(item)}>
                            {item.placePrediction.text.text}

                        </button>
                    ))}
                </div>
            )}



            {/* Apt + Country */}
            <div className=" grid grid-cols-1 lg:grid-cols-2 gap-5">
                <FormikFormInput
                    name="facilityAddressApt"
                    label="Apt/Unit"
                    trim
                    maxLength={100}
                    className="h-10 !rounded-full"
                    placeholder="Enter"
                />

                <FormikFormSelect
                    name="facilityCountryId"
                    label="Country"
                    Required
                    placeholder="Select"
                    className="h-10 !rounded-full"
                    options={[
                        { label: "United States", value: "US" },
                        { label: "Canada", value: "CA" },
                    ]}
                />
            </div>

            {/* City + State + ZIP */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <FormikFormInput
                    name="facilityCity"
                    label="City"
                    trim
                    Required
                    maxLength={100}
                    className="h-10 !rounded-full"
                    placeholder="Enter"
                />

                <FormikFormSelect
                    name="facilityStateId"
                    label="State"
                    placeholder="Select"
                    Required
                    className="h-10 !rounded-full"
                    options={[
                        { label: "California", value: "CA" },
                        { label: "Texas", value: "TX" },
                        { label: "Florida", value: "FL" },
                    ]}
                />

                <FormikFormInput
                    name="facilityZipCode"
                    label="ZIP Code"
                    trim
                    Required
                    filterType="number"
                    maxLength={10}
                    className="h-10 !rounded-full"
                    placeholder="Enter"
                />
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-between md:justify-end gap-3 pt-6">
                <Button
                    onClick={onPrev}
                    disabled={!isValid && isSubmitting}
                    type="button"
                    btnStyle="Secondary"
                    className="h-10 w-full md:w-[120px]"
                    buttonText="Previous"
                />

                <Button
                    onClick={onNext}
                    disabled={!isValid && isSubmitting}
                    type="button"
                    btnStyle="Primary"
                    className="h-10 w-full md:w-[100px]"
                    buttonText="Next"
                />
            </div>
        </div>
    )
}

export default memo(FacilityServiceLocationInformation)