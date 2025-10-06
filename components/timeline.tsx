"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { TimelineEvent } from "@/lib/types"
import { AlertCircle, FileText, Activity, Pill } from "lucide-react"

interface TimelineProps {
  events: TimelineEvent[]
}

export function Timeline({ events }: TimelineProps) {
  const getIcon = (type: TimelineEvent["type"]) => {
    switch (type) {
      case "alert":
        return AlertCircle
      case "note":
        return FileText
      case "vital_change":
        return Activity
      case "medication":
        return Pill
    }
  }

  const getIconColor = (severity?: TimelineEvent["severity"]) => {
    if (!severity) return "bg-blue-500/10 text-blue-600 dark:text-blue-500"
    switch (severity) {
      case "critical":
        return "bg-red-500/10 text-red-600 dark:text-red-500"
      case "warning":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-500"
      default:
        return "bg-blue-500/10 text-blue-600 dark:text-blue-500"
    }
  }

  return (
    <div className="space-y-4">
      {events.map((event, index) => {
        const Icon = getIcon(event.type)
        return (
          <div key={event.id} className="relative flex gap-4">
            {/* Timeline line */}
            {index !== events.length - 1 && <div className="absolute left-5 top-12 h-full w-0.5 bg-border" />}

            {/* Icon */}
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                getIconColor(event.severity),
              )}
            >
              <Icon className="h-5 w-5" />
            </div>

            {/* Content */}
            <Card className="flex-1 border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h4 className="font-semibold text-card-foreground">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                  </div>
                  <time className="text-xs text-muted-foreground">
                    {new Date(event.timestamp).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </time>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      })}
    </div>
  )
}
