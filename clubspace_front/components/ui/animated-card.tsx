"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  hoverScale?: boolean
  glowEffect?: boolean
}

export function AnimatedCard({ children, className, hoverScale = true, glowEffect = false }: AnimatedCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className={cn(
        "transition-all duration-300 ease-out cursor-pointer",
        hoverScale && "hover:scale-[1.02] hover:-translate-y-1",
        glowEffect && isHovered && "shadow-2xl shadow-cyan-500/20",
        "hover:shadow-xl",
        className,
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </Card>
  )
}
