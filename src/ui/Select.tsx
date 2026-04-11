import * as React from "react"
import { cn } from "../lib/utils"

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          "flex h-10 w-full appearance-none border-2 border-carbon-gray bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:border-signal-blue focus-visible:ring-1 focus-visible:ring-signal-blue disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      >
        {props.children}
      </select>
    )
  }
)
Select.displayName = "Select"

export { Select }