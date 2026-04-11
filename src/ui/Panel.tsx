import * as React from "react"
import { cn } from "../lib/utils"

const Panel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "h-full w-full border-2 border-carbon-gray bg-white p-4 sm:p-6",
      className
    )}
    {...props}
  />
))
Panel.displayName = "Panel"

export { Panel }