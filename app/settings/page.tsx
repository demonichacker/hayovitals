"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { useVitals } from "@/contexts/vitals-context"
import { useTheme } from "@/contexts/theme-context"
import { isAuthenticated, saveThresholds } from "@/lib/storage"
import { useToast } from "@/hooks/use-toast"
import { Moon, Sun, User, Bell, Activity } from "lucide-react"
import type { VitalThresholds } from "@/lib/types"

// Prevent static generation for this page since it uses theme context
export const runtime = 'edge'

function SettingsPage() {
  const router = useRouter()
  const { thresholds, updateThresholds } = useVitals()
  const { theme, toggleTheme } = useTheme()
  const { toast } = useToast()
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const [localThresholds, setLocalThresholds] = useState<VitalThresholds>(thresholds)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
    }
  }, [router])

  useEffect(() => {
    setLocalThresholds(thresholds)
  }, [thresholds])

  const handleSaveThresholds = () => {
    updateThresholds(localThresholds)
    saveThresholds(localThresholds)
    toast({
      title: "Settings Saved",
      description: "Your vital thresholds have been updated successfully.",
    })
  }

  const handleResetThresholds = () => {
    const defaultThresholds: VitalThresholds = {
      heartRate: { min: 60, max: 100 },
      spO2: { min: 95, max: 100 },
      temperature: { min: 36.1, max: 37.2 },
      respiratoryRate: { min: 12, max: 20 },
      glucose: { min: 70, max: 140 },
    }
    setLocalThresholds(defaultThresholds)
    updateThresholds(defaultThresholds)
    saveThresholds(defaultThresholds)
    toast({
      title: "Thresholds Reset",
      description: "All thresholds have been reset to default values.",
    })
  }

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <main className="flex-1 lg:ml-64">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">Manage your preferences and thresholds</p>
          </div>

          <div className="space-y-6">
            {/* Profile Settings */}
            <Card className="border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg font-semibold text-card-foreground">Profile</CardTitle>
                </div>
                <CardDescription>Manage your account information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <p className="text-sm text-muted-foreground">Dr. Demo User</p>
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <p className="text-sm text-muted-foreground">demo@hayovitals.com</p>
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <p className="text-sm text-muted-foreground">Healthcare Provider</p>
                </div>
              </CardContent>
            </Card>

            {/* Appearance Settings */}
            {isClient && (
              <Card className="border-border bg-card">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    {theme === "dark" ? (
                      <Moon className="h-5 w-5 text-primary" />
                    ) : (
                      <Sun className="h-5 w-5 text-primary" />
                    )}
                    <CardTitle className="text-lg font-semibold text-card-foreground">Appearance</CardTitle>
                  </div>
                  <CardDescription>Customize the look and feel of the application</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Dark Mode</Label>
                      <p className="text-sm text-muted-foreground">Toggle between light and dark themes</p>
                    </div>
                    <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Notification Settings */}
            <Card className="border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg font-semibold text-card-foreground">Notifications</CardTitle>
                </div>
                <CardDescription>Configure how you receive alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive alerts for critical patient events</p>
                  </div>
                  <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Sound Alerts</Label>
                    <p className="text-sm text-muted-foreground">Play sound for critical alerts</p>
                  </div>
                  <Switch checked={soundEnabled} onCheckedChange={setSoundEnabled} />
                </div>
              </CardContent>
            </Card>

            {/* Vital Thresholds */}
            <Card className="border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg font-semibold text-card-foreground">Vital Thresholds</CardTitle>
                </div>
                <CardDescription>Set custom thresholds for patient vital alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Heart Rate */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">Heart Rate (bpm)</Label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Minimum</span>
                      <span className="font-medium text-card-foreground">{localThresholds.heartRate.min}</span>
                    </div>
                    <Slider
                      value={[localThresholds.heartRate.min]}
                      onValueChange={([value]) =>
                        setLocalThresholds((prev) => ({
                          ...prev,
                          heartRate: { ...prev.heartRate, min: value },
                        }))
                      }
                      min={40}
                      max={80}
                      step={1}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Maximum</span>
                      <span className="font-medium text-card-foreground">{localThresholds.heartRate.max}</span>
                    </div>
                    <Slider
                      value={[localThresholds.heartRate.max]}
                      onValueChange={([value]) =>
                        setLocalThresholds((prev) => ({
                          ...prev,
                          heartRate: { ...prev.heartRate, max: value },
                        }))
                      }
                      min={80}
                      max={140}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* SpO2 */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">SpO₂ (%)</Label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Minimum</span>
                      <span className="font-medium text-card-foreground">{localThresholds.spO2.min}</span>
                    </div>
                    <Slider
                      value={[localThresholds.spO2.min]}
                      onValueChange={([value]) =>
                        setLocalThresholds((prev) => ({
                          ...prev,
                          spO2: { ...prev.spO2, min: value },
                        }))
                      }
                      min={85}
                      max={98}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Temperature */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">Temperature (°C)</Label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Minimum</span>
                      <span className="font-medium text-card-foreground">{localThresholds.temperature.min}</span>
                    </div>
                    <Slider
                      value={[localThresholds.temperature.min * 10]}
                      onValueChange={([value]) =>
                        setLocalThresholds((prev) => ({
                          ...prev,
                          temperature: { ...prev.temperature, min: value / 10 },
                        }))
                      }
                      min={350}
                      max={370}
                      step={1}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Maximum</span>
                      <span className="font-medium text-card-foreground">{localThresholds.temperature.max}</span>
                    </div>
                    <Slider
                      value={[localThresholds.temperature.max * 10]}
                      onValueChange={([value]) =>
                        setLocalThresholds((prev) => ({
                          ...prev,
                          temperature: { ...prev.temperature, max: value / 10 },
                        }))
                      }
                      min={370}
                      max={390}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Respiratory Rate */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">Respiratory Rate (/min)</Label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Minimum</span>
                      <span className="font-medium text-card-foreground">{localThresholds.respiratoryRate.min}</span>
                    </div>
                    <Slider
                      value={[localThresholds.respiratoryRate.min]}
                      onValueChange={([value]) =>
                        setLocalThresholds((prev) => ({
                          ...prev,
                          respiratoryRate: { ...prev.respiratoryRate, min: value },
                        }))
                      }
                      min={8}
                      max={16}
                      step={1}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Maximum</span>
                      <span className="font-medium text-card-foreground">{localThresholds.respiratoryRate.max}</span>
                    </div>
                    <Slider
                      value={[localThresholds.respiratoryRate.max]}
                      onValueChange={([value]) =>
                        setLocalThresholds((prev) => ({
                          ...prev,
                          respiratoryRate: { ...prev.respiratoryRate, max: value },
                        }))
                      }
                      min={16}
                      max={30}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Glucose */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">Glucose (mg/dL)</Label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Minimum</span>
                      <span className="font-medium text-card-foreground">{localThresholds.glucose.min}</span>
                    </div>
                    <Slider
                      value={[localThresholds.glucose.min]}
                      onValueChange={([value]) =>
                        setLocalThresholds((prev) => ({
                          ...prev,
                          glucose: { ...prev.glucose, min: value },
                        }))
                      }
                      min={60}
                      max={90}
                      step={5}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Maximum</span>
                      <span className="font-medium text-card-foreground">{localThresholds.glucose.max}</span>
                    </div>
                    <Slider
                      value={[localThresholds.glucose.max]}
                      onValueChange={([value]) =>
                        setLocalThresholds((prev) => ({
                          ...prev,
                          glucose: { ...prev.glucose, max: value },
                        }))
                      }
                      min={120}
                      max={180}
                      step={5}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button onClick={handleSaveThresholds} className="flex-1">
                    Save Changes
                  </Button>
                  <Button onClick={handleResetThresholds} variant="outline" className="flex-1 bg-transparent">
                    Reset to Defaults
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

export default SettingsPage
