import * as React from "react"
import { cn } from "@/lib/utils"

interface ProgressProps {
  value: number
  max?: number
  className?: string
  indicatorClassName?: string
}

const Progress = React.forwardRef<
  HTMLDivElement,
  ProgressProps
>(({ value, max = 100, className, indicatorClassName }, ref) => {
  const percentage = Math.min((value / max) * 100, 100)
  
  return (
    <div
      ref={ref}
      className={cn("h-2 w-full overflow-hidden rounded-full bg-[#2d3748]", className)}
    >
      <div
        className={cn(
          "h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300",
          indicatorClassName
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
})
Progress.displayName = "Progress"

export { Progress }
