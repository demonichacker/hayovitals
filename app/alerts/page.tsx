"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useVitals } from "@/contexts/vitals-context"
import { isAuthenticated } from "@/lib/storage"
import { Bell, AlertTriangle, AlertCircle, CheckCircle, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Alert } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import LoaderSpinner from "@/components/loader-spinner"

export default function AlertsPage() {
  const router = useRouter()
  const { alerts, acknowledgeAlert } = useVitals()
  const { toast } = useToast()
  const [filter, setFilter] = useState<"all" | "active" | "acknowledged">("active")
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

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === "active") return !alert.acknowledged
    if (filter === "acknowledged") return alert.acknowledged
    return true
  })

  const criticalAlerts = filteredAlerts.filter((a) => a.severity === "critical")
  const warningAlerts = filteredAlerts.filter((a) => a.severity === "warning")

  const handleAcknowledge = (alertId: string) => {
    acknowledgeAlert(alertId)
    toast({
      title: "Alert Acknowledged",
      description: "The alert has been marked as acknowledged.",
    })
  }

  const getSeverityIcon = (severity: Alert["severity"]) => {
    switch (severity) {
      case "critical":
        return <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-500" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-500" />
      default:
        return <Bell className="h-5 w-5 text-blue-600 dark:text-blue-500" />
    }
  }

  const getSeverityBorderColor = (severity: Alert["severity"]) => {
    switch (severity) {
      case "critical":
        return "border-l-red-500"
      case "warning":
        return "border-l-amber-500"
      default:
        return "border-l-blue-500"
    }
  }

  const getTimeAgo = (timestamp: string) => {
    const now = new Date()
    const alertTime = new Date(timestamp)
    const diffMs = now.getTime() - alertTime.getTime()
    const diffMins = Math.floor(diffMs / 60000)

    if (diffMins < 1) return "Just now"
    if (diffMins < 60) return `${diffMins}m ago`
    const diffHours = Math.floor(diffMins / 60)
    if (diffHours < 24) return `${diffHours}h ago`
    const diffDays = Math.floor(diffHours / 24)
    return `${diffDays}d ago`
  }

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
            <h1 className="text-3xl font-bold text-foreground">Alerts Center</h1>
            <p className="text-muted-foreground">Monitor and manage patient alerts</p>
          </div>

          {/* Summary Cards */}
          <div className="mb-8 grid gap-6 sm:grid-cols-3">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Critical Alerts</p>
                    <p className="text-3xl font-bold text-red-600 dark:text-red-500">{criticalAlerts.length}</p>
                  </div>
                  <div className="rounded-lg bg-red-500/10 p-3">
                    <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-500" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Warning Alerts</p>
                    <p className="text-3xl font-bold text-amber-600 dark:text-amber-500">{warningAlerts.length}</p>
                  </div>
                  <div className="rounded-lg bg-amber-500/10 p-3">
                    <AlertTriangle className="h-6 w-6 text-amber-600 dark:text-amber-500" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Alerts</p>
                    <p className="text-3xl font-bold text-card-foreground">{alerts.length}</p>
                  </div>
                  <div className="rounded-lg bg-primary/10 p-3">
                    <Bell className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Alerts List with Tabs */}
          <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
            <TabsList className="mb-6">
              <TabsTrigger value="active">Active ({alerts.filter((a) => !a.acknowledged).length})</TabsTrigger>
              <TabsTrigger value="acknowledged">
                Acknowledged ({alerts.filter((a) => a.acknowledged).length})
              </TabsTrigger>
              <TabsTrigger value="all">All ({alerts.length})</TabsTrigger>
            </TabsList>

            <TabsContent value={filter} className="space-y-4">
              {filteredAlerts.length === 0 ? (
                <Card className="border-border bg-card">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <CheckCircle className="mb-4 h-12 w-12 text-green-600 dark:text-green-500" />
                    <h3 className="mb-2 text-lg font-semibold text-card-foreground">No alerts to display</h3>
                    <p className="text-muted-foreground">
                      {filter === "active"
                        ? "All alerts have been acknowledged"
                        : filter === "acknowledged"
                          ? "No acknowledged alerts yet"
                          : "No alerts in the system"}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredAlerts.map((alert) => (
                  <Card
                    key={alert.id}
                    className={cn(
                      "border-l-4 border-border bg-card transition-all hover:shadow-md",
                      getSeverityBorderColor(alert.severity),
                      alert.severity === "critical" && !alert.acknowledged && "animate-pulse-slow",
                    )}
                  >
                    <CardContent className="p-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex gap-3 flex-1">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                            {getSeverityIcon(alert.severity)}
                          </div>
                          <div className="space-y-1 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-semibold text-card-foreground text-sm sm:text-base">{alert.message}</h3>
                              <StatusBadge status={alert.severity} />
                              {alert.acknowledged && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 px-1.5 py-0.5 text-xs font-medium text-green-600 dark:text-green-500">
                                  <CheckCircle className="h-3 w-3" />
                                  Acknowledged
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-muted-foreground">
                              <button
                                onClick={() => router.push(`/patients/${alert.patientId}`)}
                                className="font-medium text-primary hover:underline"
                              >
                                {alert.patientName}
                              </button>
                              {alert.vitalType && (
                                <span>• {alert.vitalType}</span>
                              )}
                              {alert.value !== undefined && (
                                <span>• {alert.value}</span>
                              )}
                              <span className="font-medium">{getTimeAgo(alert.timestamp)}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2 sm:flex-col sm:items-end">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => router.push(`/patients/${alert.patientId}`)}
                            className="text-xs"
                          >
                            <ExternalLink className="mr-1 h-3 w-3 sm:mr-2 sm:h-4 sm:w-4" />
                            <span className="hidden sm:inline">View Patient</span>
                            <span className="sm:hidden">View</span>
                          </Button>
                          {!alert.acknowledged && (
                            <Button size="sm" onClick={() => handleAcknowledge(alert.id)} className="text-xs">
                              Acknowledge
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
