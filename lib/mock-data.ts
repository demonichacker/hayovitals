import type { Patient, VitalReading, Alert, TimelineEvent } from "./types"

export const MOCK_PATIENTS: Patient[] = [
  {
    id: "P001",
    name: "Sarah Johnson",
    age: 67,
    gender: "female",
    room: "ICU-201",
    admissionDate: "2025-09-28",
    status: "stable",
    deviceId: "DEV-001",
    batteryLevel: 85,
  },
  {
    id: "P002",
    name: "Michael Chen",
    age: 54,
    gender: "male",
    room: "Ward-305",
    admissionDate: "2025-09-29",
    status: "warning",
    deviceId: "DEV-002",
    batteryLevel: 45,
  },
  {
    id: "P003",
    name: "Emily Rodriguez",
    age: 42,
    gender: "female",
    room: "ICU-203",
    admissionDate: "2025-09-30",
    status: "critical",
    deviceId: "DEV-003",
    batteryLevel: 92,
  },
  {
    id: "P004",
    name: "James Wilson",
    age: 71,
    gender: "male",
    room: "Ward-412",
    admissionDate: "2025-09-27",
    status: "stable",
    deviceId: "DEV-004",
    batteryLevel: 68,
  },
  {
    id: "P005",
    name: "Aisha Patel",
    age: 38,
    gender: "female",
    room: "Ward-308",
    admissionDate: "2025-10-01",
    status: "stable",
    deviceId: "DEV-005",
    batteryLevel: 91,
  },
  {
    id: "P006",
    name: "Robert Martinez",
    age: 59,
    gender: "male",
    room: "ICU-204",
    admissionDate: "2025-09-26",
    status: "warning",
    deviceId: "DEV-006",
    batteryLevel: 23,
  },
]

// Generate realistic vital readings
export function generateVitalReading(patientStatus: Patient["status"], baseTime: Date = new Date()): VitalReading {
  const statusMultipliers = {
    stable: { hr: 1, spo2: 1, temp: 1, rr: 1, glucose: 1 },
    warning: { hr: 1.15, spo2: 0.95, temp: 1.02, rr: 1.2, glucose: 1.3 },
    critical: { hr: 1.35, spo2: 0.88, temp: 1.05, rr: 1.4, glucose: 1.6 },
  }

  const mult = statusMultipliers[patientStatus]
  const variance = () => (Math.random() - 0.5) * 0.1

  return {
    timestamp: baseTime.toISOString(),
    heartRate: Math.round((72 + variance() * 10) * mult.hr),
    spO2: Math.round((98 + variance() * 2) * mult.spo2),
    temperature: Number.parseFloat(((36.8 + variance() * 0.5) * mult.temp).toFixed(1)),
    respiratoryRate: Math.round((16 + variance() * 4) * mult.rr),
    bloodPressureSystolic: Math.round(120 + variance() * 15),
    bloodPressureDiastolic: Math.round(80 + variance() * 10),
    glucose: Math.round((95 + variance() * 15) * mult.glucose),
  }
}

// Generate historical vitals for charts
export function generateVitalHistory(patientStatus: Patient["status"], hours = 24): VitalReading[] {
  const history: VitalReading[] = []
  const now = new Date()

  for (let i = hours; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000)
    history.push(generateVitalReading(patientStatus, time))
  }

  return history
}

export const MOCK_ALERTS: Alert[] = [
  {
    id: "A001",
    patientId: "P003",
    patientName: "Emily Rodriguez",
    severity: "critical",
    message: "SpO2 dropped below 88%",
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    acknowledged: false,
    vitalType: "SpO2",
    value: 86,
  },
  {
    id: "A002",
    patientId: "P002",
    patientName: "Michael Chen",
    severity: "warning",
    message: "Heart rate elevated above threshold",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    acknowledged: false,
    vitalType: "Heart Rate",
    value: 105,
  },
  {
    id: "A003",
    patientId: "P006",
    patientName: "Robert Martinez",
    severity: "warning",
    message: "Device battery below 25%",
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    acknowledged: false,
  },
  {
    id: "A004",
    patientId: "P003",
    patientName: "Emily Rodriguez",
    severity: "critical",
    message: "Respiratory rate critically high",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    acknowledged: true,
    vitalType: "Respiratory Rate",
    value: 28,
  },
]

export function generateTimelineEvents(patientId: string): TimelineEvent[] {
  return [
    {
      id: `T${patientId}-1`,
      type: "alert",
      timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      title: "Vital Alert",
      description: "SpO2 levels dropped below normal range",
      severity: "warning",
    },
    {
      id: `T${patientId}-2`,
      type: "note",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      title: "Nurse Note",
      description: "Patient resting comfortably. Vitals stable.",
    },
    {
      id: `T${patientId}-3`,
      type: "medication",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      title: "Medication Administered",
      description: "Administered prescribed medication as scheduled",
    },
    {
      id: `T${patientId}-4`,
      type: "vital_change",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      title: "Vitals Updated",
      description: "Regular vital signs check completed",
    },
  ]
}

export const DEFAULT_THRESHOLDS = {
  heartRate: { min: 60, max: 100 },
  spO2: { min: 95, max: 100 },
  temperature: { min: 36.1, max: 37.2 },
  respiratoryRate: { min: 12, max: 20 },
  glucose: { min: 70, max: 140 },
}
