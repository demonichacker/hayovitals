export type PatientStatus = "stable" | "warning" | "critical"
export type AlertSeverity = "info" | "warning" | "critical"

export interface Patient {
  id: string
  name: string
  age: number
  gender: "male" | "female" | "other"
  room: string
  admissionDate: string
  status: PatientStatus
  photoUrl?: string
  deviceId: string
  batteryLevel: number
}

export interface VitalReading {
  timestamp: string
  heartRate: number
  spO2: number
  temperature: number
  respiratoryRate: number
  bloodPressureSystolic: number
  bloodPressureDiastolic: number
  glucose: number
}

export interface PatientVitals {
  patientId: string
  current: VitalReading
  history: VitalReading[]
}

export interface Alert {
  id: string
  patientId: string
  patientName: string
  severity: AlertSeverity
  message: string
  timestamp: string
  acknowledged: boolean
  vitalType?: string
  value?: number
}

export interface TimelineEvent {
  id: string
  type: "alert" | "note" | "vital_change" | "medication"
  timestamp: string
  title: string
  description: string
  severity?: AlertSeverity
}

export interface VitalThresholds {
  heartRate: { min: number; max: number }
  spO2: { min: number; max: number }
  temperature: { min: number; max: number }
  respiratoryRate: { min: number; max: number }
  glucose: { min: number; max: number }
}
