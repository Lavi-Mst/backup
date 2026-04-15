import { Success } from '@/assets'
type SuccessProp = {
  title?: string
  message?: string
}
const SuccessBox = ({ title, message }: SuccessProp) => {
  return (
    <div className="relative mt-10 rounded-2xl overflow-hidden w-full h-[220px]">
      <img src={Success} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0  " />
      <div className="absolute inset-0 flex flex-col items-center mt-20 justify-center  text-center z-10 px-6">
        <h2 className="text-lg text-black font-semibold ">{title}</h2>

        <p className="text-sm  mt-1">{message}</p>
      </div>
    </div>
  )
}

export default SuccessBox
