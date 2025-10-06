"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useVitals } from "@/contexts/vitals-context"
import { isAuthenticated } from "@/lib/storage"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import LoaderSpinner from "@/components/loader-spinner"

export default function AnalyticsPage() {
  const router = useRouter()
  const { patients, vitals, alerts } = useVitals()
  const [pageLoading, setPageLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setPageLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
    }
  }, [router])

  // Patient distribution by status
  const statusDistribution = [
    {
      name: "Stable",
      value: patients.filter((p) => p.status === "stable").length,
      color: "hsl(var(--chart-5))",
    },
    {
      name: "Warning",
      value: patients.filter((p) => p.status === "warning").length,
      color: "hsl(var(--chart-3))",
    },
    {
      name: "Critical",
      value: patients.filter((p) => p.status === "critical").length,
      color: "hsl(var(--chart-1))",
    },
  ]

  // Average heart rate by patient
  const avgHeartRateData = patients.map((patient) => {
    const patientVitals = vitals.get(patient.id)
    return {
      name: patient.name.split(" ")[0],
      heartRate: patientVitals?.current.heartRate || 0,
    }
  })

  // Alerts per day (mock data for last 7 days)
  const alertsPerDay = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    const dayAlerts = alerts.filter((alert) => {
      const alertDate = new Date(alert.timestamp)
      return alertDate.toDateString() === date.toDateString()
    })
    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      critical: dayAlerts.filter((a) => a.severity === "critical").length,
      warning: dayAlerts.filter((a) => a.severity === "warning").length,
    }
  })

  // Average vitals across all patients
  const avgVitalsData = [
    {
      vital: "Heart Rate",
      value: Math.round(Array.from(vitals.values()).reduce((sum, v) => sum + v.current.heartRate, 0) / vitals.size),
      unit: "bpm",
    },
    {
      vital: "SpO₂",
      value: Math.round(Array.from(vitals.values()).reduce((sum, v) => sum + v.current.spO2, 0) / vitals.size),
      unit: "%",
    },
    {
      vital: "Temp",
      value: Number.parseFloat(
        (Array.from(vitals.values()).reduce((sum, v) => sum + v.current.temperature, 0) / vitals.size).toFixed(1),
      ),
      unit: "°C",
    },
    {
      vital: "Resp Rate",
      value: Math.round(
        Array.from(vitals.values()).reduce((sum, v) => sum + v.current.respiratoryRate, 0) / vitals.size,
      ),
      unit: "/min",
    },
  ]

  // Battery levels distribution
  const batteryDistribution = [
    { range: "0-25%", count: patients.filter((p) => p.batteryLevel <= 25).length },
    { range: "26-50%", count: patients.filter((p) => p.batteryLevel > 25 && p.batteryLevel <= 50).length },
    { range: "51-75%", count: patients.filter((p) => p.batteryLevel > 50 && p.batteryLevel <= 75).length },
    { range: "76-100%", count: patients.filter((p) => p.batteryLevel > 75).length },
  ]

  if (pageLoading) {
    return <LoaderSpinner />
  }

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <main className="flex-1 lg:ml-64">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
            <p className="text-muted-foreground">Comprehensive insights and trends</p>
          </div>

          {/* Charts Grid */}
          <div className="space-y-6">
            {/* Row 1: Patient Status Distribution & Alerts Trend */}
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-card-foreground">
                    Patient Status Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={statusDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {statusDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "0.5rem",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-card-foreground">Alerts Per Day (7 Days)</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={alertsPerDay}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="day" className="text-xs text-muted-foreground" />
                      <YAxis className="text-xs text-muted-foreground" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "0.5rem",
                        }}
                      />
                      <Legend />
                      <Bar dataKey="critical" stackId="a" fill="hsl(var(--chart-1))" name="Critical" />
                      <Bar dataKey="warning" stackId="a" fill="hsl(var(--chart-3))" name="Warning" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Row 2: Average Heart Rate by Patient */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-card-foreground">
                  Average Heart Rate by Patient
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={avgHeartRateData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="name" className="text-xs text-muted-foreground" />
                    <YAxis className="text-xs text-muted-foreground" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "0.5rem",
                      }}
                      formatter={(value: number) => [`${value} bpm`, "Heart Rate"]}
                    />
                    <Bar dataKey="heartRate" fill="hsl(var(--chart-2))" name="Heart Rate (bpm)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Row 3: Average Vitals & Battery Distribution */}
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-card-foreground">
                    Average Vitals (All Patients)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {avgVitalsData.map((vital) => (
                      <div key={vital.vital} className="flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground">{vital.vital}</span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-card-foreground">{vital.value}</span>
                          <span className="text-sm text-muted-foreground">{vital.unit}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-card-foreground">
                    Device Battery Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={batteryDistribution} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis type="number" className="text-xs text-muted-foreground" />
                      <YAxis dataKey="range" type="category" className="text-xs text-muted-foreground" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "0.5rem",
                        }}
                        formatter={(value: number) => [`${value} devices`, "Count"]}
                      />
                      <Bar dataKey="count" fill="hsl(var(--chart-4))" name="Devices" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Summary Stats */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="border-border bg-card">
                <CardContent className="p-6">
                  <p className="text-sm font-medium text-muted-foreground">Total Patients</p>
                  <p className="text-3xl font-bold text-card-foreground">{patients.length}</p>
                </CardContent>
              </Card>
              <Card className="border-border bg-card">
                <CardContent className="p-6">
                  <p className="text-sm font-medium text-muted-foreground">Active Alerts</p>
                  <p className="text-3xl font-bold text-amber-600 dark:text-amber-500">
                    {alerts.filter((a) => !a.acknowledged).length}
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border bg-card">
                <CardContent className="p-6">
                  <p className="text-sm font-medium text-muted-foreground">Critical Patients</p>
                  <p className="text-3xl font-bold text-red-600 dark:text-red-500">
                    {patients.filter((p) => p.status === "critical").length}
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border bg-card">
                <CardContent className="p-6">
                  <p className="text-sm font-medium text-muted-foreground">Stable Patients</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-500">
                    {patients.filter((p) => p.status === "stable").length}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
