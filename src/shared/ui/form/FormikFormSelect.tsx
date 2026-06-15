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
  options: Option[];
  Required?: boolean;
  placeholder?: string;
  onChange?: (option: Option | null) => void;
}

const FormikFormSelect = ({
  name,
  options,
  onChange,
  ...props
}: FormikFormSelectProps) => {
  const [field, meta, helpers] = useField<{
    id: string;
    label: string;
  } | null>(name);

  const selectedOption =
    options.find((option) => option.value === field.value?.id) ?? null;

  return (
    <Dropdown<Option>
      {...props}
      options={options}
      value={selectedOption}
      onChange={(option) => {
        helpers.setValue(
          option
            ? {
                id: option.value,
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