import Lottie from 'lottie-react'
import loaderAnimation from '@/assets/loader.json'

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/30">
      <Lottie
        animationData={loaderAnimation}
        loop
        autoplay
        className="w-[100px] h-[100px]"
      />
    </div>
  )
}

export default Loader
