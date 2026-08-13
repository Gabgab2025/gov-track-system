import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded px-4 py-3 text-sm flex items-start gap-3",
  {
    variants: {
      variant: {
        default: "",
        destructive: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  style,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      style={{
        border: `1px solid ${variant === 'destructive' ? 'rgba(255,61,96,0.3)' : '#e8ecf4'}`,
        backgroundColor: variant === 'destructive' ? 'rgba(255,61,96,0.08)' : '#f8f9fa',
        borderRadius: 4,
        ...style,
      }}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("font-semibold leading-none tracking-tight", className)}
      style={{ fontSize: 13, color: '#343a40' }}
      {...props}
    />
  )
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn("text-sm", className)}
      style={{ fontSize: 13, color: '#505d69' }}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription }
