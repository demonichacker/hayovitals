"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import type { Patient, PatientVitals, Alert, VitalThresholds } from "@/lib/types"
import { MOCK_PATIENTS, MOCK_ALERTS, generateVitalReading, generateVitalHistory } from "@/lib/mock-data"
import { getStoredAlerts, saveAlerts, getStoredThresholds } from "@/lib/storage"

interface VitalsContextType {
  patients: Patient[]
  vitals: Map<string, PatientVitals>
  alerts: Alert[]
  thresholds: VitalThresholds
  acknowledgeAlert: (alertId: string) => void
  updateThresholds: (newThresholds: VitalThresholds) => void
}

const VitalsContext = createContext<VitalsContextType | undefined>(undefined)

export function VitalsProvider({ children }: { children: ReactNode }) {
  const [patients] = useState<Patient[]>(MOCK_PATIENTS)
  const [vitals, setVitals] = useState<Map<string, PatientVitals>>(new Map())
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [thresholds, setThresholds] = useState<VitalThresholds>(getStoredThresholds())

  // Initialize vitals with history
  useEffect(() => {
    const initialVitals = new Map<string, PatientVitals>()
    patients.forEach((patient) => {
      initialVitals.set(patient.id, {
        patientId: patient.id,
        current: generateVitalReading(patient.status),
        history: generateVitalHistory(patient.status, 24),
      })
    })
    setVitals(initialVitals)

    // Load stored alerts or use mock
    const storedAlerts = getStoredAlerts()
    setAlerts(storedAlerts.length > 0 ? storedAlerts : MOCK_ALERTS)
  }, [patients])

  // Simulate real-time vitals updates every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setVitals((prevVitals) => {
        const newVitals = new Map(prevVitals)
        patients.forEach((patient) => {
          const patientVitals = newVitals.get(patient.id)
          if (patientVitals) {
            const newReading = generateVitalReading(patient.status)
            newVitals.set(patient.id, {
              ...patientVitals,
              current: newReading,
              history: [...patientVitals.history.slice(-47), newReading],
            })

            // Check for threshold violations and create alerts
            checkThresholds(patient, newReading)
          }
        })
        return newVitals
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [patients, thresholds])

  const checkThresholds = useCallback(
    (patient: Patient, reading: any) => {
      const newAlerts: Alert[] = []
      const timestamp = Date.now()

      if (reading.heartRate < thresholds.heartRate.min || reading.heartRate > thresholds.heartRate.max) {
        newAlerts.push({
          id: `A${timestamp}-${Math.random().toString(36).substr(2, 9)}-HR`,
          patientId: patient.id,
          patientName: patient.name,
          severity: reading.heartRate > thresholds.heartRate.max + 20 ? "critical" : "warning",
          message: `Heart rate ${reading.heartRate > thresholds.heartRate.max ? "elevated" : "low"}: ${reading.heartRate} bpm`,
          timestamp: new Date().toISOString(),
          acknowledged: false,
          vitalType: "Heart Rate",
          value: reading.heartRate,
        })
      }

      if (reading.spO2 < thresholds.spO2.min) {
        newAlerts.push({
          id: `A${timestamp}-${Math.random().toString(36).substr(2, 9)}-SPO2`,
          patientId: patient.id,
          patientName: patient.name,
          severity: reading.spO2 < 90 ? "critical" : "warning",
          message: `SpO2 dropped to ${reading.spO2}%`,
          timestamp: new Date().toISOString(),
          acknowledged: false,
          vitalType: "SpO2",
          value: reading.spO2,
        })
      }

      if (newAlerts.length > 0) {
        setAlerts((prev) => {
          const updated = [...newAlerts, ...prev]
          // Keep only the most recent 15 alerts
          const limited = updated.slice(0, 15)
          saveAlerts(limited)
          return limited
        })
      }
    },
    [thresholds],
  )

  const acknowledgeAlert = useCallback((alertId: string) => {
    setAlerts((prev) => {
      const updated = prev.map((alert) => (alert.id === alertId ? { ...alert, acknowledged: true } : alert))
      saveAlerts(updated)
      return updated
    })
  }, [])

  const updateThresholds = useCallback((newThresholds: VitalThresholds) => {
    setThresholds(newThresholds)
  }, [])

  return (
    <VitalsContext.Provider
      value={{
        patients,
        vitals,
        alerts,
        thresholds,
        acknowledgeAlert,
        updateThresholds,
      }}
    >
      {children}
    </VitalsContext.Provider>
  )
}

export function useVitals() {
  const context = useContext(VitalsContext)
  if (!context) {
    throw new Error("useVitals must be used within VitalsProvider")
  }
  return context
}
