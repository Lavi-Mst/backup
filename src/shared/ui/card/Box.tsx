import type { BoxPropsI } from './card.type'

const Box = <T,>({ data, renderCard }: BoxPropsI<T>) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 md:hidden gap-3 mb-3">
      {data?.map((item, index) => (
        <div key={index}>{renderCard(item)}</div>
      ))}
    </div>
  )
}

export default Box
