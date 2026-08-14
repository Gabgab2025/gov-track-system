import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, style, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-16 w-full px-3 py-2 text-sm transition-colors",
        "placeholder:text-[#74788d] outline-none resize-none",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      style={{
        border: '1px solid #e8ecf4',
        borderRadius: 4,
        color: '#505d69',
        fontSize: 13.3,
        backgroundColor: '#fff',
        ...style,
      }}
      onFocus={e => { e.currentTarget.style.borderColor = '#5664d2'; e.currentTarget.style.boxShadow = '0 0 0 2px rgba(86,100,210,0.15)'; }}
      onBlur={e => { e.currentTarget.style.borderColor = '#e8ecf4'; e.currentTarget.style.boxShadow = 'none'; }}
      {...props}
    />
  )
}

export { Textarea }
