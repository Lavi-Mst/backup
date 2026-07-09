import { useState, useEffect, type ReactNode } from 'react'
import clsx from 'clsx'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { IconPropsI } from '@/shared'

interface Step {
  id: string
  label: string
  icons: React.ComponentType<IconPropsI>
}
interface Props {
  currentStep: number
  setStep: (step: number) => void
  id?: boolean
  steps: Step[]
  children: ReactNode
}
const MobileStepper = ({ currentStep, setStep, children, id, steps }: Props) => {
  const [openIndex, setOpenIndex] = useState(currentStep)

  useEffect(() => {
    setOpenIndex(currentStep)
  }, [currentStep])

  const toggle = (index: number) => {
    if (id) {
      setOpenIndex(openIndex === index ? -1 : index)
      setStep(index)
    }
  }

  return (
    <div className="p-0 md:hidden">
      {steps.map((step, index) => {
        const Icon = step.icons
        const isCompleted = index < currentStep
        const isCurrent = index === currentStep
        const isUpcoming = index > currentStep
        const canNavigate = index <= currentStep || Boolean(id)

        return (
          <div key={step.id} className="border-t">
            <div
              onClick={() => toggle(index)}
              className={clsx(
                'flex justify-between items-center px-3 py-4 m',
                canNavigate
                  ? 'cursor-pointer'
                  : 'cursor-not-allowed opacity-50 border-t-2',
                isCurrent && 'bg-primary/10',
              )}
            >
              <div className="flex items-center gap-2">
                <div
                  className={clsx(
                    'w-[22px] h-[22px] rounded-md flex items-center justify-center border transition',
                    isCurrent && 'bg-primary border-primary',
                    isCompleted && 'bg-white border-gray-300',
                    isUpcoming && 'bg-white border-gray-300',
                  )}
                >
                  {Icon && (
                    <Icon
                      width={14}
                      height={14}
                      fill={isCurrent ? '#FFFFFF' : '#000000'}
                      stroke={isCurrent ? '#FFFFFF' : '#000000'}
                    />
                  )}
                </div>

                <span
                  className={clsx(
                    'pt-1 text-sm ',
                    isCurrent && 'text-black font-semibold',
                    isCompleted && 'text-gray-800',
                    isUpcoming && 'text-gray-800',
                  )}
                >
                  {step.label}
                </span>
              </div>

              {openIndex === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>

            {openIndex === index && <div className="p-6 pt-1">{children}</div>}
          </div>
        )
      })}
    </div>
  )
}

export default MobileStepper
