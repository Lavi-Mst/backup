import clsx from 'clsx'

interface CheckboxProps<T> {
  isSelected: (option: T) => boolean
  option: T
}

const Checkbox = <T,>({ isSelected, option }: CheckboxProps<T>) => {
  return (
    <div
      className={clsx(
        'w-[18px] h-[18px] rounded flex items-center justify-center border',
        isSelected(option) ? 'bg-primary border-primary' : 'border-gray-300',
      )}
    >
      {isSelected(option) && <span className="text-white text-[10px]">✓</span>}
    </div>
  )
}

export default Checkbox
