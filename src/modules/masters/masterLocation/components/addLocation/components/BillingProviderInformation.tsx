import { LENGTH_CONSTANT } from "@/shared/constants/length_constant"
import Button from "@/shared/ui/button/Button"
import FormikFormInput from "@/shared/ui/form/FormikFormInput"
import FormikFormSelect from "@/shared/ui/form/FormikFormSelect"
import { useFormikContext } from "formik"
import type { FormValues, Suggestion } from "../../../types/masterLocation.type"
import { useEffect, useState } from "react"
import PageHeader from "@/shared/components/pageHeader/PageHeader"

interface BillingProviderInformationProps {
   onNext: () => void
    onPrev: () => void
    fetchAddressList: Suggestion[]
    showList: boolean
    onSelectPlace: (item: Suggestion) => Promise<void>;
    setLocationSearchTerm: (arg: string) => void
    formateData: any
}

export const US_STATES = [
    { id: 1, code: "AL", name: "Alabama" },
    { id: 2, code: "AK", name: "Alaska" },
    { id: 3, code: "AZ", name: "Arizona" },
    { id: 4, code: "AR", name: "Arkansas" },
    { id: 5, code: "CA", name: "California" },
    { id: 6, code: "CO", name: "Colorado" },
    { id: 7, code: "CT", name: "Connecticut" },
    { id: 8, code: "DE", name: "Delaware" },
    { id: 9, code: "FL", name: "Florida" },
    { id: 10, code: "GA", name: "Georgia" },
    { id: 11, code: "HI", name: "Hawaii" },
    { id: 12, code: "ID", name: "Idaho" },
    { id: 13, code: "IL", name: "Illinois" },
    { id: 14, code: "IN", name: "Indiana" },
    { id: 15, code: "IA", name: "Iowa" },
    { id: 16, code: "KS", name: "Kansas" },
    { id: 17, code: "KY", name: "Kentucky" },
    { id: 18, code: "LA", name: "Louisiana" },
    { id: 19, code: "ME", name: "Maine" },
    { id: 20, code: "MD", name: "Maryland" },
    { id: 21, code: "MA", name: "Massachusetts" },
    { id: 22, code: "MI", name: "Michigan" },
    { id: 23, code: "MN", name: "Minnesota" },
    { id: 24, code: "MS", name: "Mississippi" },
    { id: 25, code: "MO", name: "Missouri" },
    { id: 26, code: "MT", name: "Montana" },
    { id: 27, code: "NE", name: "Nebraska" },
    { id: 28, code: "NV", name: "Nevada" },
    { id: 29, code: "NH", name: "New Hampshire" },
    { id: 30, code: "NJ", name: "New Jersey" },
    { id: 31, code: "NM", name: "New Mexico" },
    { id: 32, code: "NY", name: "New York" },
    { id: 33, code: "NC", name: "North Carolina" },
    { id: 34, code: "ND", name: "North Dakota" },
    { id: 35, code: "OH", name: "Ohio" },
    { id: 36, code: "OK", name: "Oklahoma" },
    { id: 37, code: "OR", name: "Oregon" },
    { id: 38, code: "PA", name: "Pennsylvania" },
    { id: 39, code: "RI", name: "Rhode Island" },
    { id: 40, code: "SC", name: "South Carolina" },
    { id: 41, code: "SD", name: "South Dakota" },
    { id: 42, code: "TN", name: "Tennessee" },
    { id: 43, code: "TX", name: "Texas" },
    { id: 44, code: "UT", name: "Utah" },
    { id: 45, code: "VT", name: "Vermont" },
    { id: 46, code: "VA", name: "Virginia" },
    { id: 47, code: "WA", name: "Washington" },
    { id: 48, code: "WV", name: "West Virginia" },
    { id: 49, code: "WI", name: "Wisconsin" },
    { id: 50, code: "WY", name: "Wyoming" }
];

const BillingProviderInformation = ({
    onNext,
    onPrev,
    fetchAddressList,
    showList,
    onSelectPlace,
    formateData,

    setLocationSearchTerm
}: BillingProviderInformationProps) => {
    const [facilityTypes, setFacilityTypes] = useState([{ name: "aaa", id: "1111" }, { name: "other", id: "11111" }]);
    const { isValid, isSubmitting, setFieldValue,values } = useFormikContext<FormValues>()
        useEffect(() => {
            if (!formateData) return
            setFieldValue("facilityZipCode", formateData?.postal_code);
    
            const mappedData = US_STATES.find(
                state =>
                    state.name.toLowerCase() ===
                    formateData?.administrative_area_level_1?.toLowerCase() ||
                    state.code.toLowerCase() ===
                    formateData?.administrative_area_level_1?.toLowerCase()
            );
            setFieldValue(
                "facilityCountryId",
                formateData?.political
            );
            setFieldValue(
                "facilityStateId", mappedData?.id
            );
            setFieldValue(
                "facilityCity",
                formateData?.locality
            );
    
    
        }, [formateData])
    return (
        <div className=" relative space-y-3 md:px-14">
            <div className="flex items-center gap-2">
                <PageHeader
                    title='Billing Provider Information / Box33'
                    isToolTip={true}
                    tooltipText=""
                />
            </div>

            {/* Facility Type + NPI */}
            <div className=" lg:flex gap-3">
                <FormikFormSelect
                    name="taxonomyCodeId"
                    label="Taxonomy Codes"
                    placeholder="Select"
                    className="h-8 !rounded-full "
                    Required
                    options={
                        facilityTypes?.map((item: any) => ({
                            label: item.name,
                            value: item.id,
                        })) || []
                    }
                    />
               

                {values?.taxonomyCodeId === "11111" && (
                    <FormikFormInput
                    name="billingProviderTaxonomyCode"
                    label="Billing Provider Taxonomy Code"
                    trim
                    Required
                    filterType="number"
                    maxLength={10}
                    className="h-8 !rounded-full"
                    placeholder="Enter"
                    />
                )}

                <FormikFormInput
                    name="billingNpiNumber"
                    label="Billing NPI Number / Box 33a"
                    trim
                    filterType="number"
                    maxLength={10}
                    className="h-8 !rounded-full"
                    placeholder="Enter"
                    />
                  
            </div>

            {/* Facility Name */}
            <FormikFormInput
                name="billingProviderName"
                label="Billing Provider Name"
                trim
                maxLength={LENGTH_CONSTANT.LIMIT.MAX_NAME}
                className="h-8 !rounded-full"
                placeholder="Enter"
            />

            {/* Location */}


            <FormikFormInput
                name="billingAddress"
                label="Location"
                trim
                Required
                maxLength={LENGTH_CONSTANT.LIMIT.MAX_ADDRESS}
                className="h-8 !rounded-full"
                placeholder="Enter"
                onChange={(value) => setLocationSearchTerm(value)}
            />
            {showList && (
                <div className="absolute z-10 rounded-md border bg-white shadow-lg">
                    {fetchAddressList?.map((item, index) => (
                        <button
                            key={index}
                            type="button"
                            className="w-full border-b px-4 py-3 text-left hover:bg-gray-100 last:border-b-0"
                            onClick={() => onSelectPlace(item)}>
                            {item.placePrediction.text.text}

                        </button>
                    ))}
                </div>
            )}



            {/* Apt + Country */}
            <div className=" grid grid-cols-1 lg:grid-cols-2 gap-5">
                <FormikFormInput
                    name="billingAddressApt"
                    label="Apt/Unit"
                    trim
                    maxLength={100}
                    className="h-8 !rounded-full"
                    placeholder="Enter"
                />
                <FormikFormSelect
                    name="billingCountryId"
                    label="Country"
                    Required
                    placeholder="Select"
                    className="h-8 !rounded-full"
                    options={US_STATES?.map((state: any) => ({
                        label: state.name,
                        value: state.id,
                    })) || []}
                />

                
            </div>

            {/* City + State + ZIP */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <FormikFormInput
                    name="billingCity"
                    label="City"
                    trim
                    Required
                    maxLength={100}
                    className="h-8 !rounded-full"
                    placeholder="Enter"
                />
                <FormikFormSelect
                    name="billingStateId"
                    label="State"
                    placeholder="Select"
                    Required
                    className="h-8 !rounded-full"
                    options={US_STATES?.map((state: any) => ({
                        label: state.name,
                        value: state.id,
                    })) || []}
                />

                
                <FormikFormInput
                    name="billingZipCode"
                    label="ZIP Code"
                    trim
                    Required
                    filterType="number"
                    maxLength={10}
                    className="h-8 !rounded-full"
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
                    className="h-8 w-full md:w-[120px]"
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

export default BillingProviderInformation