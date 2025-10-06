"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts"
import type { VitalReading } from "@/lib/types"

interface VitalDetailChartProps {
  data: VitalReading[]
  vitalKey: keyof VitalReading
  title: string
  unit: string
  color: string
  threshold?: { min: number; max: number }
}

export function VitalDetailChart({ data, vitalKey, title, unit, color, threshold }: VitalDetailChartProps) {
  const chartData = data.slice(-24).map((reading) => ({
    time: new Date(reading.timestamp).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    value: reading[vitalKey] as number,
  }))

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-card-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="time" className="text-xs text-muted-foreground" tick={{ fontSize: 10 }} />
            <YAxis className="text-xs text-muted-foreground" tick={{ fontSize: 10 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "0.5rem",
              }}
              formatter={(value: number) => [`${value} ${unit}`, title]}
            />
            {threshold && (
              <>
                <ReferenceLine y={threshold.max} stroke="hsl(var(--destructive))" strokeDasharray="3 3" />
                <ReferenceLine y={threshold.min} stroke="hsl(var(--destructive))" strokeDasharray="3 3" />
              </>
            )}
            <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
