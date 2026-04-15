import type { IconPropsI } from '@/shared/types/svg.type'

const ManageAgencyIcon: React.FC<IconPropsI> = ({
  width = 18,
  height = 18,
  className = '',
  fill = '#101010',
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
      <path
        d="M7.22222 14.7462H15V6.96842C15 6.10931 14.3036 5.41287 13.4444 5.41287H10.3333M7.22222 11.6351H7.23M11.8889 11.6351H11.8967M4.11111 11.6351H4.11889M7.22222 8.52398H7.23M11.8889 8.52398H11.8967M4.11111 8.52398H4.11889M7.22222 5.41287H7.23M4.11111 5.41287H4.11889M10.3333 14.7462V3.85731C10.3333 2.9982 9.63691 2.30176 8.77778 2.30176H2.55556C1.69645 2.30176 1 2.9982 1 3.85731V14.7462H10.3333Z"
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default ManageAgencyIcon
