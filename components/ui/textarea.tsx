import * as React from "react"

import { cn } from "@/lib/utils"

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[80px] w-full rounded-lg border border-[rgba(255,255,255,0.06)] bg-[#1a1a24] px-3 py-2 text-sm text-[#ededed] shadow-sm transition-colors placeholder:text-[#ededed]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c5ce7]/50 focus-visible:border-[#6c5ce7]/50 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

export { Textarea }
