import { useField } from "formik";
import Dropdown from "@/shared/ui/dropdown/Dropdown";

type Option = {
  label: string;
  value: string;
};

interface FormikFormSelectProps {
  name: string;
  label?: string;
  className?: string;
  options: (Option | string)[];
  Required?: boolean;
  placeholder?: string;
  onChange?: (option: Option | null) => void;
}

type FieldValue = {
  value: string;
  label: string;
} | null;

const FormikFormSelect = ({
  name,
  options,
  onChange,
  ...props
}: FormikFormSelectProps) => {
  const [field, meta, helpers] = useField<FieldValue>(name);

  const normalizedOptions: Option[] = options.map((option) =>
    typeof option === "string"
      ? { label: option, value: option }
      : option
  );

  const selectedOption =
    normalizedOptions.find(
      (option) => option.value === field.value?.value
    ) ?? null;

  return (
    <Dropdown<Option>
      {...props}
      options={normalizedOptions}
      value={selectedOption}
      onChange={(option) => {
        helpers.setValue(
          option
            ? {
                value: option.value,
                label: option.label,
              }
            : null
        );

        onChange?.(option);
      }}
      error={meta.touched ? meta.error : undefined}
    />
  );
};

export default FormikFormSelect;