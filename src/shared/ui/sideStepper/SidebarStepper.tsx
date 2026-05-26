import clsx from 'clsx'

interface Step {
  id: string
  label: string
  icons: React.ComponentType<any>
}

interface Props {
  currentStep?: number
  setStep?: (step: number) => void
  id?: boolean
  steps?: Step[]
}

interface StepItemProps {
  step: Step
  index: number
  currentStep: number
  totalSteps: number
  id?: boolean
  onStepChange: (step: number) => void
}

const StepItem = ({
  step,
  index,
  currentStep,
  totalSteps,
  id,
  onStepChange,
}: StepItemProps) => {
  const Icon = step.icons

  const isCompleted = index < currentStep
  const isCurrent = index === currentStep
  const isUpcoming = index > currentStep

  const canNavigate = index <= currentStep || Boolean(id)

  return (
    <div className="relative flex items-start  gap-3 pb-5 last:pb-0">
      {/* Connector Line */}
      {index !== totalSteps - 1 && (
        <div
          className={clsx(
            'absolute left-[14px] top-[30px] h-[calc(100%-8px)] border-l-2 border-dashed',
            {
              'border-primary/50': isCompleted,
              'border-primary': isCurrent,
              'border-gray-300': isUpcoming,
            },
          )}
        />
      )}

      {/* Icon */}
      <div
        onClick={() => canNavigate && onStepChange(index)}
        className={clsx(
          'flex-shrink-0',
          canNavigate ? 'cursor-pointer' : 'cursor-not-allowed opacity-50',
        )}
      >
        <div
          className={clsx(
            'w-[30px] h-[30px] rounded-lg flex items-center justify-center border transition',
            {
              'bg-primary border-primary': isCurrent,
              'bg-white border-primary': isCompleted,
              'bg-white border-gray-300': isUpcoming,
            },
          )}
        >
          {Icon && (
            <Icon
              width={16}
              height={16}
              fill={
                isCurrent
                  ? '#FFFFFF'
                  : isCompleted
                    ? '#009F5D'
                    : '#000000'
              }
              stroke={
                isCurrent
                  ? '#FFFFFF'
                  : isCompleted
                    ? '#009F5D'
                    : '#000000'
              }
            />
          )}
        </div>
      </div>

      {/* Label */}
      <div
        onClick={() => canNavigate && onStepChange(index)}
        className={clsx(
          'flex-1 min-w-0 pt-[4px] text-[13px] leading-[16px] break-words',
          canNavigate ? 'cursor-pointer' : 'cursor-not-allowed opacity-50',
          {
            'text-black font-semibold': isCurrent,
            'text-gray-800': isCompleted || isUpcoming,
          },
        )}
      >
        {step.label}
      </div>
    </div>
  )
}

const SidebarStepper = ({
  currentStep = 0,
  setStep = () => {},
  id,
  steps = [],
}: Props) => {
  return (
    <div className="w-[261px] h-[214px] bg-white p-4 rounded-[20px] mt-[2px]  border overflow-hidden">
      <div className="h-full overflow-y-auto no-scrollbar pr-1">
        {steps.map((step, index) => (
          <StepItem
            key={step.id}
            step={step}
            index={index}
            currentStep={currentStep}
            totalSteps={steps.length}
            id={id}
            onStepChange={setStep}
          />
        ))}
      </div>
    </div>
  )
}

export default SidebarStepper