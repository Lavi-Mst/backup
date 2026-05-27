import React from 'react'
import clsx from 'clsx'
import Button from '../button/Button'

interface CardField {
  label?: string
  value?: React.ReactNode
  icon?: React.ReactNode
  className?: string
}

interface CardAction {
  icon: string | React.ReactNode
  onClick: () => void
  className?: string
}

interface InfoCardProps {
  title: string
  logo?: React.ReactNode
  subtitle?: React.ReactNode
  description?: React.ReactNode
  fields?: CardField[]
  actions?: CardAction[]
  footer?: React.ReactNode
  className?: string
}

const InfoCard: React.FC<InfoCardProps> = ({
  title,
  logo,
  subtitle,
  description,
  fields = [],
  actions = [],
  footer,
  className,
}) => {
  return (
    <div className={clsx('bg-white border rounded-[28px] overflow-hidden', className)}>
      {/* Top */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex gap-3 min-w-0">
            {logo && <div className="shrink-0">{logo}</div>}

            <div className="min-w-0">
              <h3 className="text-xl font-semibold text-black truncate">{title}</h3>

              {subtitle && <div className="mt-1 text-sm text-black/60">{subtitle}</div>}
            </div>
          </div>

          {!!actions.length && (
            <div className="flex items-center gap-1 shrink-0">
              {actions.map((action, index) => (
                <Button
                  key={index}
                  iconOnly
                  size="sm"
                  icon={action.icon}
                  onClick={action.onClick}
                  className={clsx('w-7 h-7', action.className)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Fields */}
        {!!fields.length && (
          <div className="mt-4 flex flex-col gap-3">
            {fields?.map((field, index) => (
              <div
                key={index}
                className={clsx(
                  'flex items-start gap-2 text-sm text-black/60',
                  field.className,
                )}
              >
                {field.icon && <span className="mt-[2px] shrink-0">{field.icon}</span>}

                <div className="min-w-0">
                  {field.label && (
                    <span className="font-medium mr-1">{field.label}:</span>
                  )}

                  <span className="break-words">{field.value}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {description && (
          <p className="mt-4 text-sm text-black/70 line-clamp-3">{description}</p>
        )}
      </div>

      {/* Footer */}
      {footer && <div className="border-t px-5 py-4">{footer}</div>}
    </div>
  )
}

export default InfoCard
