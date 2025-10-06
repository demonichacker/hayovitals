"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"
import type { LucideIcon } from "lucide-react"

interface VitalsMiniCardProps {
  label: string
  value: number
  unit: string
  icon: LucideIcon
  status: "normal" | "warning" | "critical"
  threshold?: { min: number; max: number }
}

export function VitalsMiniCard({ label, value, unit, icon: Icon, status, threshold }: VitalsMiniCardProps) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 800
    const increment = value / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= value) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        setDisplayValue(Number(start.toFixed(1)))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [value])

  const statusColors = {
    normal: "border-green-500/20 bg-green-500/5",
    warning: "border-amber-500/20 bg-amber-500/5",
    critical: "border-red-500/20 bg-red-500/5 animate-pulse",
  }

  const iconColors = {
    normal: "text-green-600 dark:text-green-500",
    warning: "text-amber-600 dark:text-amber-500",
    critical: "text-red-600 dark:text-red-500",
  }

  return (
    <Card className={cn("border-2", statusColors[status])}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className="text-2xl font-bold text-card-foreground">
              {displayValue}
              <span className="ml-1 text-sm font-normal text-muted-foreground">{unit}</span>
            </p>
            {threshold && (
              <p className="text-xs text-muted-foreground">
                Range: {threshold.min}-{threshold.max}
              </p>
            )}
          </div>
          <Icon className={cn("h-8 w-8", iconColors[status])} />
        </div>
      </CardContent>
    </Card>
  )
}
