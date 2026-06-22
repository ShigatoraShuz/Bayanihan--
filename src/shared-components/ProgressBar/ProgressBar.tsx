import { cn } from "../../lib/cn"

interface ProgressBarProps {
  value: number
  max?: number
  className?: string
  showLabel?: boolean
  size?: "sm" | "md" | "lg"
}

const sizeStyles: Record<string, string> = {
  sm: "h-2 rounded-full",
  md: "h-3 rounded-full",
  lg: "h-5 rounded-xl",
}

export function ProgressBar({ className, max = 100, showLabel = false, size = "md", value }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(value, max))
  const percent = max > 0 ? Math.round((clamped / max) * 100) : 0
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className={cn("w-full overflow-hidden bg-[var(--bb-border)]", sizeStyles[size])} role="progressbar" aria-valuenow={clamped} aria-valuemin={0} aria-valuemax={max} aria-label={`${percent}% complete`}>
        <div
          className={cn(
            "h-full bg-[var(--bb-green)] transition-[width] duration-300",
            sizeStyles[size],
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
      {showLabel ? <span className="text-xs font-bold text-[var(--bb-muted)]">{percent}%</span> : null}
    </div>
  )
}
