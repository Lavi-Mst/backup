import { useFormikContext } from "formik"
import type { FormValues } from "../types/therapy.type"
import PageHeader from "@/shared/components/pageHeader/PageHeader"
import FormikFormInput from "@/shared/ui/form/FormikFormInput"
import { LENGTH_CONSTANT } from "@/shared/constants/length_constant"
import Button from "@/shared/ui/button/Button"
import { useAppSelector } from "@/shared/hooks/hook"
import FormikFormSelect from "@/shared/ui/form/FormikFormSelect"
import FormikFormTextarea from "@/shared/ui/form/FormikFormTextarea"
import { THERAPY_FIELDS } from "../constants/fields.constant"
import CustomCheckbox from "@/shared/ui/form/CustomCheckBox"
import { OTHER } from "@/shared/constants/common.constant"
interface TherapyInformationProps {
    onNext?: () => void
}
const TherapyInformation = ({
    onNext,
}: TherapyInformationProps) => {
    const { isValid, isSubmitting, setFieldValue, values } = useFormikContext<FormValues>()
    const { taxonomyCode } = useAppSelector((state) => state?.app?.dropdownList) || {}
    const existingTaxonomyCode = taxonomyCode?.find(
        item =>
            item.id === values?.taxonomyCodeId?.value &&
            item.code?.toLowerCase().includes(OTHER)
    );

    const shouldShowTaxonomyField =
        values.taxonomyCodeId?.label?.trim()?.toLowerCase() === OTHER ||
        !!existingTaxonomyCode;

    return (
        <div className="space-y-5 md:px-14">
            <PageHeader
                title="Therapy Information"
                tooltipText=""
                className="text-2xl"
            />
            <div className="grid grid-cols-1 md:grid-cols-2  gap-5">
                <FormikFormInput
                    name={THERAPY_FIELDS.NAME.name}
                    label={THERAPY_FIELDS.NAME.label}
                    maxLength={LENGTH_CONSTANT.LIMIT.THERAPY_NAME}
                    placeholder={`Enter ${THERAPY_FIELDS.NAME.label}`}
                    Required
                    className="h-8 !rounded-full"
                    />

                <FormikFormSelect
                    name={THERAPY_FIELDS.TaxonomyCode.name}
                    label={THERAPY_FIELDS.TaxonomyCode.label}
                    placeholder={`Enter ${THERAPY_FIELDS.TaxonomyCode.label}`}
                    className="h-8 !rounded-full"
                    Required
                    options={
                        taxonomyCode?.map(
                            (item: { code: string; title: string; id: string }) => ({
                                label: [item.code, item.title?.trim().toLowerCase() === OTHER.trim().toLowerCase() ? "": item?.title]
                                .filter(Boolean)
                                .join("-"),
                                value: item.id,
                            })
                        ) || []
                    }
                    />
                {shouldShowTaxonomyField && (
                    <div className="md:col-span-2">
                        <FormikFormInput
                            name={THERAPY_FIELDS.TaxonomyCodeOther.name}
                            label={THERAPY_FIELDS.TaxonomyCodeOther.label}
                            maxLength={LENGTH_CONSTANT.LIMIT.TAXONOMY_CODE_OTHER}
                            placeholder={`Enter ${THERAPY_FIELDS.TaxonomyCodeOther.name}`}
                            trim
                            Required
                            filterType="alphanumeric"
                            className="h-10 !rounded-full"
                            />
                    </div>
                )}
                <div className="md:col-span-2">
                    <FormikFormTextarea
                        name={THERAPY_FIELDS.DESCRIPTION.name}
                        placeholder={`Enter ${THERAPY_FIELDS.DESCRIPTION.name}`}
                        maxLength={LENGTH_CONSTANT.LIMIT.DESCRIPTION}
                        label={THERAPY_FIELDS.DESCRIPTION.label}
                        rows={LENGTH_CONSTANT.LIMIT.TEXT_AREA_ROW}
                        trimStart
                    />
                </div>
                <div className="md:col-span-2">
                    <label className="flex items-center gap-2 border rounded-full px-4 py-2">
                        <CustomCheckbox
                            checked={values.isActive}
                            label={THERAPY_FIELDS.IS_ACTIVE.label}
                            onChange={(checked) =>
                                setFieldValue(THERAPY_FIELDS.IS_ACTIVE.name, checked)
                            }
                        />
                    </label>
                </div>

            </div>

            <div className="flex justify-end">
                <Button
                    onClick={onNext}
                    disabled={!isValid || isSubmitting}
                    buttonText={THERAPY_FIELDS.BTN_TEXT.ADD}
                    type="submit"
                    btnStyle="Primary"
                    className="h-12 w-28 !rounded-3xl"
                />
            </div>
        </div>
    )
}

export default TherapyInformation
