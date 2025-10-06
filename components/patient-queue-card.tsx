"use client"

import { Card, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import type { Patient } from "@/lib/types"
import { Battery } from "lucide-react"
import { cn } from "@/lib/utils"
import { memo } from "react"

interface PatientQueueCardProps {
  patient: Patient
  currentVitals?: {
    heartRate: number
    spO2: number
    temperature: number
  }
}

export const PatientQueueCard = memo(function PatientQueueCard({ patient, currentVitals }: PatientQueueCardProps) {
  const router = useRouter()

  const getBatteryColor = (level: number) => {
    if (level > 50) return "text-green-600 dark:text-green-500"
    if (level > 20) return "text-amber-600 dark:text-amber-500"
    return "text-red-600 dark:text-red-500"
  }

  return (
    <Card
      className={cn(
        "border-border bg-card transition-all hover:shadow-md",
        patient.status === "critical" && "animate-pulse-slow border-red-500/50",
      )}
    >
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
              {patient.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div className="space-y-1 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <h3 className="font-semibold text-card-foreground">{patient.name}</h3>
                <StatusBadge status={patient.status} />
              </div>
              <p className="text-sm text-muted-foreground">
                {patient.age} yrs • {patient.gender} • Room {patient.room}
              </p>
              {currentVitals && (
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="text-muted-foreground">
                    HR: <span className="font-medium text-card-foreground">{currentVitals.heartRate}</span> bpm
                  </span>
                  <span className="text-muted-foreground">
                    SpO₂: <span className="font-medium text-card-foreground">{currentVitals.spO2}</span>%
                  </span>
                  <span className="text-muted-foreground">
                    Temp: <span className="font-medium text-card-foreground">{currentVitals.temperature}</span>°C
                  </span>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2">
            <div className="flex items-center gap-1 text-sm">
              <Battery className={cn("h-4 w-4", getBatteryColor(patient.batteryLevel))} />
              <span className={cn("font-medium", getBatteryColor(patient.batteryLevel))}>{patient.batteryLevel}%</span>
            </div>
            <Button size="sm" variant="outline" onClick={() => router.push(`/patients/${patient.id}`)}>
              View Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
})
