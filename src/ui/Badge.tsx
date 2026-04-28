import * as React from "react"
import { cn } from "../lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "blue" | "success" | "danger" | "secondary" | "secondary-outline"
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center px-2.5 py-0.5 text-xs font-semibold uppercase tracking-widest transition-colors focus:outline-none focus:ring-2 focus:ring-signal-blue focus:ring-offset-2",
          {
            "bg-black text-white": variant === "default",
            "border-2 border-black text-black": variant === "outline",
            "bg-signal-blue text-white": variant === "blue",
            "bg-green-600 text-white": variant === "success",
            "bg-red-600 text-white": variant === "danger",
            "bg-carbon-gray text-white": variant === "secondary",
            "border border-carbon-gray text-black": variant === "secondary-outline",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Badge.displayName = "Badge"

export { Badge }