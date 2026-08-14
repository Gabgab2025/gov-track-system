import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-150 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-offset-1 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "text-white hover:opacity-90 active:opacity-100",
        destructive:
          "text-white hover:opacity-90",
        outline:
          "border bg-transparent hover:bg-[#f8f9fa] transition-colors",
        secondary:
          "hover:opacity-90",
        ghost:
          "hover:bg-[#f8f9fa] transition-colors",
        link:
          "underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 text-sm",
        sm: "h-8 px-3 text-xs",
        lg: "h-10 px-6 text-sm",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  style,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button"

  const getDefaultStyle = () => {
    if (variant === 'default' || !variant) {
      return { backgroundColor: '#5664d2', borderRadius: 4, ...style };
    }
    if (variant === 'destructive') {
      return { backgroundColor: '#ff3d60', borderRadius: 4, ...style };
    }
    if (variant === 'secondary') {
      return { backgroundColor: '#eff2f7', color: '#505d69', borderRadius: 4, ...style };
    }
    if (variant === 'outline') {
      return { borderColor: '#e8ecf4', color: '#505d69', borderRadius: 4, ...style };
    }
    if (variant === 'ghost') {
      return { borderRadius: 4, color: '#505d69', ...style };
    }
    return { borderRadius: 4, ...style };
  };

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      style={getDefaultStyle()}
      {...props}
    />
  )
}

export { Button, buttonVariants }
