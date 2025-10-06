"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import type { VitalReading } from "@/lib/types"

interface VitalsTrendChartProps {
  data: VitalReading[]
  title?: string
}

export function VitalsTrendChart({ data, title = "Clinic-Wide Vitals Trends" }: VitalsTrendChartProps) {
  const chartData = data.slice(-12).map((reading) => ({
    time: new Date(reading.timestamp).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    "Heart Rate": reading.heartRate,
    "SpO₂": reading.spO2,
    Temperature: reading.temperature * 10, // Scale for visibility
  }))

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-card-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="time" className="text-xs text-muted-foreground" />
            <YAxis className="text-xs text-muted-foreground" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "0.5rem",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="Heart Rate"
              stroke="hsl(var(--chart-1))"
              strokeWidth={2}
              dot={false}
              name="Heart Rate (bpm)"
            />
            <Line
              type="monotone"
              dataKey="SpO₂"
              stroke="hsl(var(--chart-2))"
              strokeWidth={2}
              dot={false}
              name="SpO₂ (%)"
            />
            <Line
              type="monotone"
              dataKey="Temperature"
              stroke="hsl(var(--chart-4))"
              strokeWidth={2}
              dot={false}
              name="Temp (°C × 10)"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
