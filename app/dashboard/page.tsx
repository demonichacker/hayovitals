"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { KPICard } from "@/components/kpi-card"
import { PatientQueueCard } from "@/components/patient-queue-card"
import { VitalsTrendChart } from "@/components/vitals-trend-chart"
import { useVitals } from "@/contexts/vitals-context"
import { isAuthenticated } from "@/lib/storage"
import { Users, Bell, Activity, TrendingUp } from "lucide-react"
import { generateVitalHistory } from "@/lib/mock-data"
import LoaderSpinner from "@/components/loader-spinner"

export default function DashboardPage() {
  const router = useRouter()
  const { patients, vitals, alerts } = useVitals()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
    }
  }, [router])

  const activeAlerts = alerts.filter((a) => !a.acknowledged)
  const criticalAlerts = activeAlerts.filter((a) => a.severity === "critical")
  const patientsOnline = patients.length

  // Calculate average heart rate across all patients
  const avgHeartRate = Math.round(
    Array.from(vitals.values()).reduce((sum, v) => sum + v.current.heartRate, 0) / vitals.size,
  )

  // Get aggregated vitals for trend chart
  const aggregatedVitals = generateVitalHistory("stable", 12)

  if (loading) {
    return <LoaderSpinner />
  }

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <main className="flex-1 lg:ml-64">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Real-time patient monitoring overview</p>
          </div>

          {/* KPI Cards */}
          <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <KPICard
              title="Patients Online"
              value={patientsOnline}
              icon={Users}
              colorClass="text-blue-600 dark:text-blue-500"
              trend={{ value: 12, isPositive: true }}
            />
            <KPICard
              title="Active Alerts"
              value={activeAlerts.length}
              icon={Bell}
              colorClass={
                criticalAlerts.length > 0 ? "text-red-600 dark:text-red-500" : "text-amber-600 dark:text-amber-500"
              }
              trend={{ value: 8, isPositive: false }}
            />
            <KPICard
              title="Avg Heart Rate"
              value={avgHeartRate}
              icon={Activity}
              colorClass="text-primary"
              suffix=" bpm"
            />
            <KPICard
              title="System Status"
              value="Optimal"
              icon={TrendingUp}
              colorClass="text-green-600 dark:text-green-500"
            />
          </div>

          {/* Vitals Trend Chart */}
          <div className="mb-8">
            <VitalsTrendChart data={aggregatedVitals} />
          </div>

          {/* Patient Queue */}
          <div>
            <h2 className="mb-4 text-xl font-semibold text-foreground">Patient Queue</h2>
            <div className="space-y-4">
              {patients.map((patient) => {
                const patientVitals = vitals.get(patient.id)
                return (
                  <PatientQueueCard
                    key={patient.id}
                    patient={patient}
                    currentVitals={
                      patientVitals
                        ? {
                            heartRate: patientVitals.current.heartRate,
                            spO2: patientVitals.current.spO2,
                            temperature: patientVitals.current.temperature,
                          }
                        : undefined
                    }
                  />
                )
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
