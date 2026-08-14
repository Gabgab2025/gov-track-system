'use client';
import * as React from "react";
 import * as TabsPrimitive from"@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn("flex items-center", className)}
      style={{
        borderBottom: '2px solid #e8ecf4',
        gap: 0,
      }}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap transition-all",
        "disabled:pointer-events-none disabled:opacity-50",
        "data-[state=active]:font-semibold",
        className
      )}
      style={{
        padding: '10px 16px',
        fontSize: 13.3,
        fontWeight: 500,
        color: '#74788d',
        borderBottom: '2px solid transparent',
        marginBottom: -2,
        cursor: 'pointer',
        background: 'none',
        border: 'none',
        borderBottom: '2px solid transparent',
        transition: 'all 0.15s ease',
      } as React.CSSProperties}
      onMouseEnter={e => {
        const el = e.currentTarget;
        if (!el.dataset.state || el.dataset.state !== 'active') {
          el.style.color = '#5664d2';
        }
      }}
      onMouseLeave={e => {
        const el = e.currentTarget;
        if (!el.dataset.state || el.dataset.state !== 'active') {
          el.style.color = '#74788d';
        }
      }}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
