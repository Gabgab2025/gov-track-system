import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, style, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex w-full min-w-0 bg-white px-3 py-2 text-sm transition-colors",
        "placeholder:text-[#74788d] outline-none",
        "disabled:pointer-events-none disabled:opacity-50",
        "file:border-0 file:bg-transparent file:text-sm file:font-medium",
        className
      )}
      style={{
        height: 38,
        border: '1px solid #e8ecf4',
        borderRadius: 4,
        color: '#505d69',
        fontSize: 13.3,
        ...style,
      }}
      onFocus={e => { e.currentTarget.style.borderColor = '#5664d2'; e.currentTarget.style.boxShadow = '0 0 0 2px rgba(86,100,210,0.15)'; }}
      onBlur={e => { e.currentTarget.style.borderColor = '#e8ecf4'; e.currentTarget.style.boxShadow = 'none'; }}
      {...props}
    />
  )
}

export { Input }
