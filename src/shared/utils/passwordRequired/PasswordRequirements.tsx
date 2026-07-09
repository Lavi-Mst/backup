// PasswordRequirements.tsx
import React from 'react'

interface PasswordRequirementsProps {
  password: string
  className?: string
}

const PasswordRequirements: React.FC<PasswordRequirementsProps> = ({
  password,
  className = '',
}) => {
  const rules = [
    {
      label: 'At least 16 characters long',
      isValid: password.length >= 16,
    },
    {
      label: 'At least one uppercase letter (A-Z)',
      isValid: /[A-Z]/.test(password),
    },
    {
      label: 'At least one lowercase letter (a-z)',
      isValid: /[a-z]/.test(password),
    },
    {
      label: 'At least one numeric digit (0-9)',
      isValid: /\d/.test(password),
    },
    {
      label: 'At least one special character (e.g., @, $, !, %)',
      isValid: /[@$!%*?&#]/.test(password),
    },
  ]

  if (rules.every((rule) => rule.isValid)) return null

  return (
    <div className={`absolute left-0 right-0  bg-white z-10 ${className}`}>
      <ul className="text-xs font-normal border p-2 rounded-xl">
        {rules.map((rule, index) => (
          <li key={index} className="flex items-center gap-2 ">
            <span
              className={`text-sm font-semibold ${
                rule.isValid ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {rule.isValid ? '✔' : '✖'}
            </span>

            <span
              className={`text-xs ${rule.isValid ? 'text-green-600' : 'text-red-500'}`}
            >
              {rule.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PasswordRequirements
