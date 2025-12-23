"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface AnimatedGradientProps {
  className?: string
  children?: React.ReactNode
}

export function AnimatedGradient({ className, children }: AnimatedGradientProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-primary p-[1px]",
        className
      )}
    >
      <div className="relative h-full w-full bg-background rounded-[calc(0.5rem-1px)] p-1">
        {children}
      </div>
    </div>
  )
}
