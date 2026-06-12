import { LENGTH_CONSTANT } from "@/shared/constants/length_constant"
import Button from "@/shared/ui/button/Button"
import FormikFormInput from "@/shared/ui/form/FormikFormInput"
import FormikFormSelect from "@/shared/ui/form/FormikFormSelect"
import { useFormikContext } from "formik"
import type { FormValues, Suggestion } from "../../../types/masterLocation.type"
import { useEffect } from "react"
import PageHeader from "@/shared/components/pageHeader/PageHeader"
import { useAppDispatch, useAppSelector } from "@/shared/hooks/hook"
import { getAllDropDownListThunk } from "../../../features/masterLocation.thunk"
type SelectedPlace = {
    item: Suggestion;
    type: "facility" | "taxonomy";
}; interface BillingProviderInformationProps {
    onNext: () => void
    onPrev: () => void
    fetchAddressList: Suggestion[]
    showList: boolean
    onSelectPlace: (data: SelectedPlace) => Promise<void>;
    setLocationSearchTerm: (arg: string) => void

}
const BillingProviderInformation = ({
    onNext,
    onPrev,
    fetchAddressList,
    showList,
    onSelectPlace,
    setLocationSearchTerm
}: BillingProviderInformationProps) => {
    const { isValid, isSubmitting, setFieldValue, values } = useFormikContext<FormValues>()
    const dispatch = useAppDispatch()
    const { country, state, taxonomyCode } = useAppSelector((state) => state?.masterLocation?.dropdownList) || {}
    const existingTaxonomyCode = taxonomyCode?.find(
        item =>
            item.id === values?.taxonomyCodeId &&
            item.code?.toLowerCase().includes("other")
    );

    const shouldShowTaxonomyField =
        values?.billingCodeLabel?.trim()?.toLowerCase() === "other" ||
        !!existingTaxonomyCode;

    useEffect(() => {
        dispatch(getAllDropDownListThunk({ fields: "state,country,taxonomyCode" }))
    }, [dispatch, values])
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
                    className="h-8 !rounded-full"
                    Required
                    options={
                        taxonomyCode?.map((item: any) => ({
                            label: [item.code, item.title?.replace(/\./g, '')]
                                .filter(Boolean)
                                .join('-'),
                            value: item.id,
                        })) || []
                    }
                    onChange={(option: any) => {
                        setFieldValue("billingCodeLabel", option.label);
                    }}
                />
                {shouldShowTaxonomyField && (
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
                            onClick={() => onSelectPlace({ item, type: "taxonomy" })}>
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
                    options={country?.map((state: any) => ({
                        label: state.title,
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
                    options={state?.map((state: any) => ({
                        label: state.title,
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