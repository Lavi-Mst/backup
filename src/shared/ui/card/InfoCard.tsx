import clsx from 'clsx'
import Button from '../button/Button'
import type { InfoCardPropsI } from './card.type'

const InfoCard: React.FC<InfoCardPropsI> = ({
  title,
  logo,
  subtitle,
  description,
  showDescription = false,
  fields = [],
  actions = [],
  footer,
  className,
}) => {
  return (
    <div className={clsx('bg-white border rounded-[28px] overflow-hidden', className)}>
      {/* Top */}
      <div className="p-[18px]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex gap-3 min-w-0">
            {logo && <div className="shrink-0">{logo}</div>}

            <div className="min-w-0">
              <h3 className="text-[18px] font-medium text-black truncate m-0">{title}</h3>

              {subtitle && <div className="mt-1 text-sm text-black/60">{subtitle}</div>}
            </div>
          </div>

          {!!actions.length && (
            <div className="flex items-center gap-0 shrink-0">
              {actions.map((action, index) => (
                <Button
                  key={index}
                  iconOnly
                  size="sm"
                  icon={action.icon}
                  onClick={action.onClick}
                  className={clsx('w-5 h-5 cursor-pointer', action.className)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Fields */}
        {!!fields.length && (
          <div className="mt-2 flex flex-col gap-2">
            {fields?.map((field, index) => {
              const showIcon = field.icon && (field.label ? true : !!field.value)
              return (
                <div
                  key={index}
                  className={clsx(
                    'flex items-start gap-2 text-xs text-black/60',
                    field.className,
                  )}
                >
                  {showIcon && <span className="mt-[2px] shrink-0">{field.icon}</span>}

                  <div className="min-w-0">
                    {field.label && (
                      <div className="font-bold text-black/80">{field.label}</div>
                    )}

                    <div className="break-words"> {field.value ?? '\u00A0'}</div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {showDescription && (
          <div className="border-t  -mx-[18px] px-[18px] mt-4">
            <p className="m-0 mt-2 text-xs text-black/80 line-clamp-2 min-h-8">
              {description || '\u00A0'}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      {footer && <div className="border-t px-5 py-4">{footer}</div>}
    </div>
  )
}

export default InfoCard
