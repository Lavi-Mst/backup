import { LENGTH_CONSTANT } from "@/shared/constants/length_constant"
import Button from "@/shared/ui/button/Button"
import FormikFormInput from "@/shared/ui/form/FormikFormInput"
import FormikFormSelect from "@/shared/ui/form/FormikFormSelect"
import { useFormikContext } from "formik"
import type { FormValues } from "../../../types/masterLocation.type"
import { useState } from "react"
import PageHeader from "@/shared/components/pageHeader/PageHeader"
import useAddressSearch from "@/shared/hooks/useAddressSearch"

interface FacilityServiceLocationInformationProps {
    onNext: () => void
    onPrev: () => void
}

const FacilityServiceLocationInformation = ({
    onNext,
    onPrev,
}: FacilityServiceLocationInformationProps) => {
    const [facilityTypes, setFacilityTypes] = useState([{ name: "aaa", id: "1111" }]);
    const { isValid, isSubmitting, values } = useFormikContext<FormValues>()
    const { showList, fetchAddressList } = useAddressSearch({ searchValue: values.facilityAddress, delay: 1000 })
    console.log("dfd",showList)

    return (
        <div className="space-y-3 md:px-14">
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
                maxLength={LENGTH_CONSTANT.LIMIT.MAX_NAME}
                className="h-10 !rounded-full"
                placeholder="Enter"
            />

            {/* Location */}
            <FormikFormInput
                name="facilityAddress"
                label="Location"
                trim
                maxLength={LENGTH_CONSTANT.LIMIT.MAX_ADDRESS}
                className="h-10 !rounded-full"
                placeholder="Enter"
            />
            {showList && (
                <div className="absolute z-10 overflow-y-auto rounded-md border bg-white shadow-lg">
                    {fetchAddressList.map((item, index) => (
                        <button
                            key={index}
                            type="button"
                            className="w-full border-b px-4 py-3 text-left hover:bg-gray-100 last:border-b-0"
                            onClick={() => {
                                // setFieldValue("facilityAddress", item.address);
                            }}>
                            <div className="font-medium">{item.address}</div>

                        </button>
                    ))}
                </div>
            )}


            {/* Apt + Country */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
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
                    maxLength={100}
                    className="h-10 !rounded-full"
                    placeholder="Enter"
                />

                <FormikFormSelect
                    name="facilityStateId"
                    label="State"
                    placeholder="Select"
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

export default FacilityServiceLocationInformation