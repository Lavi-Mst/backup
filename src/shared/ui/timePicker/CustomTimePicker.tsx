import { useEffect, useMemo, useRef, useState } from "react";
import { useField, useFormikContext } from "formik";
import clsx from "clsx";
import { Clock3 } from "lucide-react";
import type { FormContextProps } from "antd/es/form/context";

type Props = {
  name: string;
  label?: string;
  placeholder?: string;
  className?: string;
};

const hours12 = Array.from({ length: 12 }, (_, i) =>
  String(i === 0 ? 12 : i).padStart(2, "0")
);

const minutes = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, "0")
);

const periods = ["AM", "PM"];

const to24Hour = (
  hour: string,
  minute: string,
  period: string
) => {
  let h = parseInt(hour);

  if (period === "AM") {
    if (h === 12) h = 0;
  } else {
    if (h !== 12) h += 12;
  }

  return `${String(h).padStart(2, "0")}:${minute}`;
};

const format12Hour = (time24?: string) => {
  if (!time24) return null;

  const [h, m] = time24.split(":");

  let hour = parseInt(h);

  const period = hour >= 12 ? "PM" : "AM";

  if (hour === 0) hour = 12;
  else if (hour > 12) hour -= 12;

  return {
    hour: String(hour).padStart(2, "0"),
    minute: m,
    period,
  };
};

const CustomTimePicker = ({
  name,
  label,
  placeholder = "Select Time",
  className,

}: Props) => {
  const [field, meta] = useField(name);
  const { setFieldValue, setFieldTouched } =
    useFormikContext<FormContextProps>();
  // const now = new Date();
  // const hour = now.getHours();
  // const minute = now.getMinutes();
  // const formattedHour = String(hour % 12 || 12).padStart(2, "0");
  // const formattedMinute = String(minute).padStart(2, "0");
  // const period = hour >= 12 ? "PM" : "AM";
  // const [selectedHour, setSelectedHour] = useState(formattedHour);
  // const [selectedMinute, setSelectedMinute] = useState(formattedMinute);
  // const [selectedPeriod, setSelectedPeriod] = useState(period);
  const parsed = useMemo(
    () => format12Hour(field.value),
    [field.value]
  );
  const [open, setOpen] = useState(false);
  const [selectedHour, setSelectedHour] = useState(
    parsed?.hour || ""
  );
  const [selectedMinute, setSelectedMinute] = useState(
    parsed?.minute || ""
  );
  const [selectedPeriod, setSelectedPeriod] = useState(
    parsed?.period || ""
  );
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const clickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", clickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        clickOutside
      );
    };
  }, []);


  const handleOk = () => {
    if (
      !selectedHour ||
      !selectedMinute ||
      !selectedPeriod
    ) {
      return;
    }

    const finalTime = to24Hour(
      selectedHour,
      selectedMinute,
      selectedPeriod
    );

    setFieldValue(name, finalTime);
    setFieldTouched(name, true);
    setOpen(false);
  };
  const handleSelect = (
    type: "hour" | "minute" | "period",
    value: string
  ) => {
    if (type === "hour") setSelectedHour(value);
    if (type === "minute") setSelectedMinute(value);
    if (type === "period") setSelectedPeriod(value);
  };

  const displayValue = parsed
    ? `${parsed.hour}:${parsed.minute} ${parsed.period}`
    : "";

  return (
    <div className="relative w-full" ref={wrapperRef}>
      {label && (
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          {label}
        </label>
      )}

      {/* INPUT */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={clsx(
          `flex h-10 w-full items-center justify-between
          rounded-2xl border 
          bg-white px-4
          text-xs font-medium
          transition-all duration-200`,
          open &&
          "border-black ring-[#0F766E]/10",
          meta.touched &&
          meta.error &&
          "border-red-400 ring-red-100",
          className
        )}
      >
        <span
          className={clsx(
            displayValue
              ? "text-gray-800"
              : "text-gray-400"
          )}
        >
          {displayValue || placeholder}
        </span>

        <Clock3
          size={18}
          className="text-primary"
        />
      </button>

      {/* PICKER */}
      {open && (
        <div
          className="
            absolute z-50 mt-3
            flex overflow-hidden
            rounded-3xl border border-gray-200
            bg-white 
            animate-in fade-in zoom-in-95
          "
        >
          {/* HOURS */}
          <div className="w-24 border-r relative border-gray-100">
            <div className="border-b bg-gray-50 py-3 text-center text-xs font-semibold tracking-wide text-gray-500">
              HOURS
            </div>

            <div className="h-64 overflow-y-auto p-2 no-scrollbar">
              {hours12.map((hour) => (
                <button
                  type="button"
                  key={hour}
                  onClick={() =>
                    handleSelect("hour", hour)
                  }
                  className={clsx(
                    `
                    mb-1 flex h-10 w-full items-center justify-center
                    rounded-xl text-sm font-medium
                    transition-all duration-150
                  `,
                    selectedHour === hour
                      ? "bg-primary text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  )}
                >
                  {hour}
                </button>
              ))}
            </div>
          </div>

          {/* MINUTES */}
          <div className="w-20 border-r border-gray-100">
            <div className="border-b bg-gray-50 py-3 text-center text-xs font-semibold tracking-wide text-gray-500">
              MIN
            </div>

            <div className="h-64 overflow-y-auto p-2 no-scrollbar">
              {minutes.map((minute) => (
                <button
                  type="button"
                  key={minute}
                  onClick={() =>
                    handleSelect("minute", minute)
                  }
                  className={clsx(
                    `
                    mb-1 flex h-10 w-full items-center justify-center
                    rounded-xl text-sm font-medium
                    transition-all duration-150
                  `,
                    selectedMinute === minute
                      ? "bg-primary text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  )}
                >
                  {minute}
                </button>
              ))}
            </div>
          </div>

          {/* AM PM */}
          <div className="w-20 flex flex-col">
            <div className="border-b bg-gray-50 py-3 text-center text-xs font-semibold tracking-wide text-gray-500">
              PERIOD
            </div>

            <div className="flex flex-col gap-3 p-3">
              {periods.map((period) => (
                <button
                  type="button"
                  key={period}
                  onClick={() => handleSelect("period", period)}
                  className={clsx(
                    `
          flex h-8 items-center justify-center
          rounded-xl text-sm font-semibold
          transition-all duration-150
        `,
                    selectedPeriod === period
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  )}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-auto flex p-2 bg-white bottom-0 justify-between gap-2 absolute w-full border-t z-20">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md border px-4 py-2 text-gray-700"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleOk}
              className="rounded-md bg-primary px-4 py-2 text-white"
            >
              OK
            </button>
          </div>
        </div>
      )}


      {/* ERROR */}
      {meta.touched && meta.error && (
        <p className="mt-2 text-xs font-medium text-red-500">
          {meta.error}
        </p>
      )}
    </div>
  );
};

export default CustomTimePicker;