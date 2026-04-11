import * as React from "react"
import { cn } from "../lib/utils"

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "blue"
}

const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-signal-blue focus:ring-offset-2",
          {
            "bg-carbon-gray text-white": variant === "default",
            "border border-carbon-gray text-black": variant === "outline",
            "bg-signal-blue text-white": variant === "blue",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Tag.displayName = "Tag"

export { Tag }