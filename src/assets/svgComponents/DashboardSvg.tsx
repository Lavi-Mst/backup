import type { IconPropsI } from '@/shared/types/svg.type'

const DashboardIcon: React.FC<IconPropsI> = ({
  width = 18,
  height = 18,
  fill = '#101010',
  className = '',
}) => {
  return (
    <svg
      width={width}
      height={height}
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_custom)">
        <path
          d="M1.39682 9.13337C1.1321 7.29353 0.999733 6.37363 1.3768 5.58711C1.75387 4.80058 2.55645 4.32249 4.16161 3.3663L5.12779 2.79076C6.58544 1.92244 7.31428 1.48828 8.11961 1.48828C8.92494 1.48828 9.6538 1.92244 11.1114 2.79076L12.0776 3.3663C13.6828 4.32249 14.4854 4.80058 14.8624 5.58711C15.2395 6.37363 15.1071 7.29353 14.8424 9.13337L14.6479 10.485C14.3078 12.8484 14.1378 14.03 13.318 14.7359C12.4982 15.4419 11.2959 15.4419 8.89131 15.4419H7.3479C4.94333 15.4419 3.74104 15.4419 2.92122 14.7359C2.1014 14.03 1.93137 12.8484 1.59132 10.485L1.39682 9.13337Z"
          stroke={fill}
          strokeWidth="1.04652"
        />
        <path
          d="M8.11963 10.5576V12.6507"
          stroke={fill}
          strokeWidth="1.04652"
          strokeLinecap="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_custom">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}

export default DashboardIcon
