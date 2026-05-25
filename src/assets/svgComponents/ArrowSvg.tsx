import type { IconPropsI } from '@/shared/types/svg.type'

interface ArrowIconPropsI extends IconPropsI {
  rotation?: number
}

const ArrowIcon: React.FC<ArrowIconPropsI> = ({
  width = 9,
  height = 5,
  fill = '#101010',
  className = '',
  rotation = 0,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 9 5"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <path
        d="M5.20711 4.54289C4.81658 4.93342 4.18342 4.93342 3.79289 4.54289L0.15533 0.90533C0.0558738 0.805874 0 0.670982 0 0.53033C0 0.237437 0.237437 0 0.53033 0H8.46967C8.76256 0 9 0.237437 9 0.53033C9 0.670982 8.94413 0.805874 8.84467 0.90533L5.20711 4.54289Z"
        fill={fill}
      />
    </svg>
  )
}

export default ArrowIcon
