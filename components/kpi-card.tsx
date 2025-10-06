"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"
import type { LucideIcon } from "lucide-react"

interface KPICardProps {
  title: string
  value: number | string
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  colorClass?: string
  suffix?: string
}

export function KPICard({ title, value, icon: Icon, trend, colorClass = "text-primary", suffix = "" }: KPICardProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const targetValue = typeof value === "number" ? value : 0

  // Animated counter
  useEffect(() => {
    if (typeof value !== "number") {
      return
    }

    let start = 0
    const duration = 1000
    const increment = targetValue / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= targetValue) {
        setDisplayValue(targetValue)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [targetValue, value])

  return (
    <Card className="border-border bg-card shadow-sm transition-shadow hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold text-card-foreground">
              {typeof value === "number" ? displayValue : value}
              {suffix}
            </p>
            {trend && (
              <p
                className={cn(
                  "text-sm font-medium",
                  trend.isPositive ? "text-green-600 dark:text-green-500" : "text-red-600 dark:text-red-500",
                )}
              >
                {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}% from yesterday
              </p>
            )}
          </div>
          <div className={cn("rounded-lg bg-opacity-10 p-3", colorClass)}>
            <Icon className={cn("h-6 w-6", colorClass)} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
