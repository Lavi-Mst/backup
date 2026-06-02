import { Info } from 'lucide-react'

interface TooltipTextProps {
  text?: string
  hidden?:boolean
  className?:string
}

const TooltipText = ({ text ,hidden=true ,className}: TooltipTextProps) => {

  return (
    <div className={`flex items-center gap-2 overflow-visible  ${className}`}>
      {/* Info Icon */}
      <div className="relative group flex items-center isolate">
        <Info size={14} className="text-primary cursor-pointer shrink-0" />

        {/* Tooltip */}
        {/* <div
          className="
            invisible opacity-0
            group-hover:visible group-hover:opacity-100
            transition-all duration-200

            absolute top-[180%] left-0
            z-[999]

            bg-black text-white text-sm
            rounded-xl px-4 py-3
            shadow-xl

            min-w-[260px]
            max-w-[340px]

            whitespace-normal break-words

            md:left-0
            md:right-auto

            right-0 sm:right-auto
          "
        > */}
        <div
          className="
             invisible opacity-0  z-[9999]
             group-hover:visible group-hover:opacity-100
             transition-all duration-200
             fixed mt-20 
             bg-black text-white text-sm
             rounded-xl px-4 py-3
             shadow-xl2
             min-w-[260px]
             max-w-[340px] 
             whitespace-normal break-words
             "
        >
          {/* Arrow */}
          <div
            className="
              absolute -top-2 left-4
              w-4 h-4
              bg-black rotate-45
            "
          />

          {text}
        </div>
      </div>
      {
        hidden && (
          <p className="text-sm text-black/70 truncate m-0 max-w-[250px]">{text}</p>

        )
      }
    </div>
  )
}

export default TooltipText
