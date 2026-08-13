'use client';
import * as React from "react";
 import * as ProgressPrimitive from"@radix-ui/react-progress";
import { cn } from "@/lib/utils";

function Progress({
  className,
  value,
  style,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn("relative w-full overflow-hidden", className)}
      style={{
        height: 6,
        backgroundColor: '#f1f5f7',
        borderRadius: 3,
        ...style,
      }}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="h-full w-full flex-1 transition-all"
        style={{
          transform: `translateX(-${100 - (value || 0)}%)`,
          backgroundColor: '#5664d2',
          borderRadius: 3,
        }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
