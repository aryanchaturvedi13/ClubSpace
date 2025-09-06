"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface GradientButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: "primary" | "secondary"
  size?: "sm" | "md" | "lg"
  className?: string
  disabled?: boolean
}

export function GradientButton({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className,
  disabled = false,
}: GradientButtonProps) {
  const [isPressed, setIsPressed] = useState(false)

  const variants = {
    primary: "bg-slate-800 hover:bg-slate-900 text-white shadow-lg",
    secondary: "bg-gray-100 hover:bg-gray-200 text-gray-800",
  }

  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      className={cn(
        "transition-all duration-200 transform hover:scale-105 active:scale-95 hover:shadow-xl",
        variants[variant],
        isPressed && "scale-95",
        disabled && "opacity-50 cursor-not-allowed hover:scale-100",
        className,
      )}
      size={size}
    >
      {children}
    </Button>
  )
}
