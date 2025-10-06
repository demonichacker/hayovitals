import { cn } from "@/lib/utils"
import type { PatientStatus, AlertSeverity } from "@/lib/types"

interface StatusBadgeProps {
  status: PatientStatus | AlertSeverity
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variants = {
    stable: "bg-green-500/10 text-green-600 dark:text-green-500 border-green-500/20",
    warning: "bg-amber-500/10 text-amber-600 dark:text-amber-500 border-amber-500/20",
    critical: "bg-red-500/10 text-red-600 dark:text-red-500 border-red-500/20",
    info: "bg-blue-500/10 text-blue-600 dark:text-blue-500 border-blue-500/20",
  }

  const labels = {
    stable: "Stable",
    warning: "Warning",
    critical: "Critical",
    info: "Info",
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variants[status],
        className,
      )}
    >
      {labels[status]}
    </span>
  )
}
