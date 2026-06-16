import clsx from 'clsx'

interface CustomCheckboxProps {
  checked: boolean
  label: string
  onChange: (checked: boolean) => void
}

const CustomCheckbox = ({ checked, label, onChange }: CustomCheckboxProps) => {
  return (
    <label
      className="flex items-center gap-2 cursor-pointer"
      onClick={() => onChange(!checked)}
    >
      <div
        className={clsx(
          'w-[12px] h-[12px] rounded flex items-center justify-center border',
          checked ? 'bg-primary border-primary' : 'border-gray-300',
        )}
      >
        {checked && <span className="text-white text-[10px]">✓</span>}
      </div>

      <span className="text-[9px]">{label}</span>
    </label>
  )
}

export default CustomCheckbox
