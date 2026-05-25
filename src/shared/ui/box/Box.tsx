interface BoxProps<T> {
  data: T[]
  renderCard: (item: T) => React.ReactNode
}

const Box = <T,>({ data, renderCard }: BoxProps<T>) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-3 mb-3">
      {data?.map((item, index) => (
        <div key={index}>{renderCard(item)}</div>
      ))}
    </div>
  )
}

export default Box
