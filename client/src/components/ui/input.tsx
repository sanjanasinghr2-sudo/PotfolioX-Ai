import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-sm text-white text-slate-100 font-medium transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-white placeholder:text-slate-400 focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-slate-900/50 disabled:opacity-50 aria-invalid:border-destructive dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-400",
        className
      )}
      {...props}
    />
  )
}

export { Input }
