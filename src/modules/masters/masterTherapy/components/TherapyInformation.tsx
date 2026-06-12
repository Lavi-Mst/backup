import { useFormikContext } from "formik"
import type { FormValues } from "../types/therapy.type"
import PageHeader from "@/shared/components/pageHeader/PageHeader"
import FormikFormInput from "@/shared/ui/form/FormikFormInput"
import { LENGTH_CONSTANT } from "@/shared/constants/length_constant"
import Button from "@/shared/ui/button/Button"
import { useAppDispatch, useAppSelector } from "@/shared/hooks/hook"
import { useEffect } from "react"
import { getAllDropDownListThunk } from "../../masterLocation/features/masterLocation.thunk"
import FormikFormSelect from "@/shared/ui/form/FormikFormSelect"
import FormikFormTextarea from "@/shared/ui/form/FormikFormTextarea"

interface TherapyInformationProps {
    onNext?: () => void
}

const TherapyInformation = ({
    onNext,
}: TherapyInformationProps) => {
    const { isValid, isSubmitting, setFieldValue, values } = useFormikContext<FormValues>()
    const dispatch = useAppDispatch()

    const { taxonomyCode } = useAppSelector((state) => state?.masterLocation?.dropdownList) || {}

    const existingTaxonomyCode = taxonomyCode?.find(
        item =>
            item.id === values?.taxonomyCodeId &&
            item.code?.toLowerCase().includes("other")
    );

    const shouldShowTaxonomyField =
        values?.taxonomyCodeLabel?.trim()?.toLowerCase() === "other" ||
        !!existingTaxonomyCode;
    useEffect(() => {
        dispatch(getAllDropDownListThunk({ fields: "taxonomyCode" }))
    }, [dispatch,values])
    return (
        <div className="space-y-5 md:px-14">
            <PageHeader
                title="Therapy Information"
                tooltipText=""
                className="text-2xl"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Therapy Name */}
                <FormikFormInput
                    name="name"
                    label="Therapy Name"
                    Required
                    className="h-8 !rounded-full"
                    placeholder="Enter"
                />

                {/* Taxonomy Code */}
                <FormikFormSelect
                    name="taxonomyCodeId"
                    label="Taxonomy Code"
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
                       
                        setFieldValue("taxonomyCodeLabel", option.label);
                    }}
                   
                />
                {shouldShowTaxonomyField && (
                    <div className="md:col-span-2">
                        <FormikFormInput
                            name="taxonomyCodeOther"
                            label="Billing Provider Taxonomy Code"
                            trim
                            Required
                            filterType="number"
                            maxLength={10}
                            className="h-10 !rounded-full"
                            placeholder="Enter"
                        />
                    </div>
                )}


                {/* Description */}
                <div className="md:col-span-2">
                    <FormikFormTextarea
                        name="description"
                        label="Description"
                        trimStart
                        maxLength={LENGTH_CONSTANT.LIMIT.DESCRIPTION}
                        placeholder="Enter"
                        rows={3}
                    />
                </div>
                <div className="md:col-span-2">
                    <label className="flex items-center gap-2 border rounded-full px-4 py-2">
                        <input
                            type="checkbox"
                            checked={values.isActive}
                            onChange={(e) =>
                                setFieldValue("isActive", e.target.checked)
                            }
                        />
                        <span>Is Active</span>
                    </label>
                </div>

            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
                <Button
                    onClick={onNext}
                    type="submit"
                    btnStyle="Primary"
                    className="h-12 w-28 !rounded-3xl"
                    buttonText="Submit"
                    disabled={!isValid || isSubmitting}
                />
            </div>
        </div>
    )
}

export default TherapyInformation
