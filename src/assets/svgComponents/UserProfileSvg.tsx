import type { IconPropsI } from '@/shared/types/svg.type'

const UserProfileIcon: React.FC<IconPropsI> = ({
  width = 14,
  height = 14,
  fill = '#101010',
  className = '',
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g clipPath="url(#clip0_user_icon)">
        <path
          d="M7.09324 6.34935C7.03042 6.34307 6.95504 6.34307 6.88594 6.34935C5.39088 6.2991 4.20361 5.07414 4.20361 3.56649C4.20361 2.02743 5.44742 0.777344 6.99273 0.777344C8.53178 0.777344 9.78187 2.02743 9.78187 3.56649C9.77559 5.07414 8.58832 6.2991 7.09324 6.34935Z"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.95266 8.66687C2.43245 9.68453 2.43245 11.3429 3.95266 12.3543C5.68017 13.5102 8.51329 13.5102 10.2408 12.3543C11.761 11.3367 11.761 9.67825 10.2408 8.66687C8.51957 7.51729 5.68645 7.51729 3.95266 8.66687Z"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_user_icon">
          <rect width="14" height="14" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}

export default UserProfileIcon
