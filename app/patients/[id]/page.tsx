"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { StatusBadge } from "@/components/status-badge"
import { VitalsMiniCard } from "@/components/vitals-mini-card"
import { VitalDetailChart } from "@/components/vital-detail-chart"
import { Timeline } from "@/components/timeline"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useVitals } from "@/contexts/vitals-context"
import { isAuthenticated, getStoredNotes, saveNote } from "@/lib/storage"
import { generateTimelineEvents } from "@/lib/mock-data"
import { ArrowLeft, Heart, Droplet, Thermometer, Wind, Activity, Battery } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import LoaderSpinner from "@/components/loader-spinner"

export default function PatientDetailPage() {
  const router = useRouter()
  const params = useParams()
  const patientId = params.id as string
  const { patients, vitals, thresholds } = useVitals()
  const [timelineEvents, setTimelineEvents] = useState(generateTimelineEvents(patientId))
  const [noteText, setNoteText] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
    }
  }, [router])

  useEffect(() => {
    const storedNotes = getStoredNotes(patientId)
    const generatedEvents = generateTimelineEvents(patientId)
    setTimelineEvents([...storedNotes, ...generatedEvents])
  }, [patientId])

  const patient = patients.find((p) => p.id === patientId)
  const patientVitals = vitals.get(patientId)

  if (!patient || !patientVitals) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Patient not found</p>
      </div>
    )
  }

  const getVitalStatus = (
    value: number,
    threshold: { min: number; max: number },
  ): "normal" | "warning" | "critical" => {
    if (value < threshold.min || value > threshold.max) {
      const deviation = Math.max(threshold.min - value, value - threshold.max)
      return deviation > (threshold.max - threshold.min) * 0.2 ? "critical" : "warning"
    }
    return "normal"
  }

  const getBatteryColor = (level: number) => {
    if (level > 50) return "text-green-600 dark:text-green-500"
    if (level > 20) return "text-amber-600 dark:text-amber-500"
    return "text-red-600 dark:text-red-500"
  }

  const handleAddNote = () => {
    if (!noteText.trim()) return

    const newNote = {
      id: `NOTE-${Date.now()}`,
      type: "note" as const,
      timestamp: new Date().toISOString(),
      title: "Clinical Note",
      description: noteText,
    }

    saveNote(patientId, newNote)
    setTimelineEvents([newNote, ...timelineEvents])
    setNoteText("")
    setIsDialogOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <main className="flex-1 lg:ml-64">
        <div className="p-6 lg:p-8">
          {/* Back Button */}
          <Button variant="ghost" onClick={() => router.push("/patients")} className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Patients
          </Button>

          {/* Patient Header */}
          <Card className="mb-8 border-border bg-card">
            <CardContent className="p-6">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-semibold text-primary">
                    {patient.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h1 className="text-2xl font-bold text-card-foreground">{patient.name}</h1>
                      <StatusBadge status={patient.status} />
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span>
                        Age: <span className="font-medium text-card-foreground">{patient.age}</span>
                      </span>
                      <span>
                        Gender: <span className="font-medium text-card-foreground">{patient.gender}</span>
                      </span>
                      <span>
                        Room: <span className="font-medium text-card-foreground">{patient.room}</span>
                      </span>
                      <span>
                        Admitted:{" "}
                        <span className="font-medium text-card-foreground">
                          {new Date(patient.admissionDate).toLocaleDateString()}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>Add Note</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Clinical Note</DialogTitle>
                      <DialogDescription>Add a note to the patient's timeline</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="note">Note</Label>
                        <Textarea
                          id="note"
                          placeholder="Enter your clinical note here..."
                          value={noteText}
                          onChange={(e) => setNoteText(e.target.value)}
                          rows={4}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleAddNote}>Save Note</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>

          {/* Live Vitals Strip */}
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">Live Vitals</h2>
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              <VitalsMiniCard
                label="Heart Rate"
                value={patientVitals.current.heartRate}
                unit="bpm"
                icon={Heart}
                status={getVitalStatus(patientVitals.current.heartRate, thresholds.heartRate)}
                threshold={thresholds.heartRate}
              />
              <VitalsMiniCard
                label="SpO₂"
                value={patientVitals.current.spO2}
                unit="%"
                icon={Droplet}
                status={getVitalStatus(patientVitals.current.spO2, thresholds.spO2)}
                threshold={thresholds.spO2}
              />
              <VitalsMiniCard
                label="Temperature"
                value={patientVitals.current.temperature}
                unit="°C"
                icon={Thermometer}
                status={getVitalStatus(patientVitals.current.temperature, thresholds.temperature)}
                threshold={thresholds.temperature}
              />
              <VitalsMiniCard
                label="Resp. Rate"
                value={patientVitals.current.respiratoryRate}
                unit="/min"
                icon={Wind}
                status={getVitalStatus(patientVitals.current.respiratoryRate, thresholds.respiratoryRate)}
                threshold={thresholds.respiratoryRate}
              />
              <VitalsMiniCard
                label="Glucose"
                value={patientVitals.current.glucose}
                unit="mg/dL"
                icon={Activity}
                status={getVitalStatus(patientVitals.current.glucose, thresholds.glucose)}
                threshold={thresholds.glucose}
              />
              <Card className="border-2 border-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground">Battery</p>
                      <p className="text-2xl font-bold text-card-foreground">
                        {patient.batteryLevel}
                        <span className="ml-1 text-sm font-normal text-muted-foreground">%</span>
                      </p>
                      <p className="text-xs text-muted-foreground">Device: {patient.deviceId}</p>
                    </div>
                    <Battery className={cn("h-8 w-8", getBatteryColor(patient.batteryLevel))} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Trend Charts */}
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">Vital Trends (24 Hours)</h2>
            <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
              <VitalDetailChart
                data={patientVitals.history}
                vitalKey="heartRate"
                title="Heart Rate"
                unit="bpm"
                color="hsl(var(--chart-1))"
                threshold={thresholds.heartRate}
              />
              <VitalDetailChart
                data={patientVitals.history}
                vitalKey="spO2"
                title="SpO₂"
                unit="%"
                color="hsl(var(--chart-2))"
                threshold={thresholds.spO2}
              />
              <VitalDetailChart
                data={patientVitals.history}
                vitalKey="temperature"
                title="Temperature"
                unit="°C"
                color="hsl(var(--chart-4))"
                threshold={thresholds.temperature}
              />
              <VitalDetailChart
                data={patientVitals.history}
                vitalKey="glucose"
                title="Glucose"
                unit="mg/dL"
                color="hsl(var(--chart-3))"
                threshold={thresholds.glucose}
              />
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h2 className="mb-4 text-xl font-semibold text-foreground">Timeline</h2>
            <Timeline events={timelineEvents} />
          </div>
        </div>
      </main>
    </div>
  )
}
