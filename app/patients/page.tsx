"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { useVitals } from "@/contexts/vitals-context"
import { isAuthenticated } from "@/lib/storage"
import { Search, ArrowUpDown } from "lucide-react"
import type { Patient } from "@/lib/types"
import LoaderSpinner from "@/components/loader-spinner"

export default function PatientsPage() {
  const router = useRouter()
  const { patients, vitals } = useVitals()
  const [searchQuery, setSearchQuery] = useState("")
  const [sortField, setSortField] = useState<keyof Patient>("name")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")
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

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.room.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const sortedPatients = [...filteredPatients].sort((a, b) => {
    const aValue = a[sortField]
    const bValue = b[sortField]
    const direction = sortDirection === "asc" ? 1 : -1

    if (typeof aValue === "string" && typeof bValue === "string") {
      return aValue.localeCompare(bValue) * direction
    }
    if (typeof aValue === "number" && typeof bValue === "number") {
      return (aValue - bValue) * direction
    }
    return 0
  })

  const handleSort = (field: keyof Patient) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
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
            <h1 className="text-3xl font-bold text-foreground">Patients</h1>
            <p className="text-muted-foreground">Manage and monitor all patients</p>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by name or room..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-hidden rounded-lg border border-border bg-card shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border bg-muted/50">
                  <tr>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("name")}
                        className="flex items-center gap-2 text-sm font-semibold text-card-foreground hover:text-primary"
                      >
                        Patient
                        <ArrowUpDown className="h-4 w-4" />
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("age")}
                        className="flex items-center gap-2 text-sm font-semibold text-card-foreground hover:text-primary"
                      >
                        Age
                        <ArrowUpDown className="h-4 w-4" />
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("room")}
                        className="flex items-center gap-2 text-sm font-semibold text-card-foreground hover:text-primary"
                      >
                        Room
                        <ArrowUpDown className="h-4 w-4" />
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left">
                      <button
                        onClick={() => handleSort("status")}
                        className="flex items-center gap-2 text-sm font-semibold text-card-foreground hover:text-primary"
                      >
                        Status
                        <ArrowUpDown className="h-4 w-4" />
                      </button>
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-card-foreground">Current Vitals</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-card-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {sortedPatients.map((patient) => {
                    const patientVitals = vitals.get(patient.id)
                    return (
                      <tr
                        key={patient.id}
                        className="transition-colors hover:bg-primary/5 cursor-pointer"
                        onClick={() => router.push(`/patients/${patient.id}`)}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                              {patient.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </div>
                            <div>
                              <p className="font-medium text-card-foreground">{patient.name}</p>
                              <p className="text-sm text-muted-foreground">{patient.gender}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-card-foreground">{patient.age}</td>
                        <td className="px-6 py-4 text-card-foreground">{patient.room}</td>
                        <td className="px-6 py-4">
                          <StatusBadge status={patient.status} />
                        </td>
                        <td className="px-6 py-4">
                          {patientVitals && (
                            <div className="space-y-1 text-sm">
                              <p className="text-muted-foreground">
                                HR:{" "}
                                <span className="font-medium text-card-foreground">
                                  {patientVitals.current.heartRate}
                                </span>{" "}
                                bpm
                              </p>
                              <p className="text-muted-foreground">
                                SpO₂:{" "}
                                <span className="font-medium text-card-foreground">{patientVitals.current.spO2}</span>%
                              </p>
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation()
                              router.push(`/patients/${patient.id}`)
                            }}
                          >
                            View Details
                          </Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card Layout */}
          <div className="md:hidden space-y-4">
            {sortedPatients.map((patient) => {
              const patientVitals = vitals.get(patient.id)
              return (
                <Card key={patient.id} className="border-border bg-card shadow-sm cursor-pointer hover:shadow-md transition-shadow" onClick={() => router.push(`/patients/${patient.id}`)}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                          {patient.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <p className="font-semibold text-card-foreground">{patient.name}</p>
                          <p className="text-sm text-muted-foreground">{patient.gender}, {patient.age} years old</p>
                        </div>
                      </div>
                      <StatusBadge status={patient.status} />
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-xs text-muted-foreground">Room</p>
                        <p className="font-medium text-card-foreground">{patient.room}</p>
                      </div>
                      {patientVitals && (
                        <div>
                          <p className="text-xs text-muted-foreground">Heart Rate</p>
                          <p className="font-medium text-card-foreground">{patientVitals.current.heartRate} bpm</p>
                        </div>
                      )}
                    </div>

                    {patientVitals && (
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">SpO₂</p>
                          <p className="font-medium text-card-foreground">{patientVitals.current.spO2}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Temperature</p>
                          <p className="font-medium text-card-foreground">{patientVitals.current.temperature}°C</p>
                        </div>
                      </div>
                    )}

                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full"
                      onClick={(e) => {
                        e.stopPropagation()
                        router.push(`/patients/${patient.id}`)
                      }}
                    >
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {sortedPatients.length === 0 && (
            <div className="mt-8 text-center text-muted-foreground">No patients found matching your search.</div>
          )}
        </div>
      </main>
    </div>
  )
}
