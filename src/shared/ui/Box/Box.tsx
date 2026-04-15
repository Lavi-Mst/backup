import type { BoxProps } from './box.types'

const Box = <T,>({ data }: BoxProps<T>) => {
  console.error(data)
  return <div></div>
}

export default Box
