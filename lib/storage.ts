import type { Alert, VitalThresholds, TimelineEvent } from "./types"
import { DEFAULT_THRESHOLDS } from "./mock-data"

const STORAGE_KEYS = {
  ALERTS: "hayovitals_alerts",
  THRESHOLDS: "hayovitals_thresholds",
  THEME: "hayovitals_theme",
  NOTES: "hayovitals_notes",
  AUTH: "hayovitals_auth",
}

// Alerts
export function getStoredAlerts(): Alert[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEYS.ALERTS)
  return stored ? JSON.parse(stored) : []
}

export function saveAlerts(alerts: Alert[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(alerts))
}

// Thresholds
export function getStoredThresholds(): VitalThresholds {
  if (typeof window === "undefined") return DEFAULT_THRESHOLDS
  const stored = localStorage.getItem(STORAGE_KEYS.THRESHOLDS)
  return stored ? JSON.parse(stored) : DEFAULT_THRESHOLDS
}

export function saveThresholds(thresholds: VitalThresholds): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.THRESHOLDS, JSON.stringify(thresholds))
}

// Theme
export function getStoredTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light"
  const stored = localStorage.getItem(STORAGE_KEYS.THEME)
  return (stored as "light" | "dark") || "light"
}

export function saveTheme(theme: "light" | "dark"): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.THEME, theme)
}

// Notes (Timeline events)
export function getStoredNotes(patientId: string): TimelineEvent[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(`${STORAGE_KEYS.NOTES}_${patientId}`)
  return stored ? JSON.parse(stored) : []
}

export function saveNote(patientId: string, note: TimelineEvent): void {
  if (typeof window === "undefined") return
  const notes = getStoredNotes(patientId)
  notes.unshift(note)
  localStorage.setItem(`${STORAGE_KEYS.NOTES}_${patientId}`, JSON.stringify(notes))
}

// Auth
export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false
  return localStorage.getItem(STORAGE_KEYS.AUTH) === "true"
}

export function setAuthenticated(value: boolean): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.AUTH, value.toString())
}
