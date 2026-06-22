import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { cn } from "../../lib/cn"

interface StatCardProps {
  icon?: LucideIcon
  label: string
  value: ReactNode
  className?: string
  variant?: "default" | "navy"
}

const variantStyles = {
  default: "woven-panel",
  navy: "bg-[var(--bb-navy)] text-white",
}

export function StatCard({ className, icon: Icon, label, value, variant = "default" }: StatCardProps) {
  return (
    <div className={cn("rounded-2xl p-5", variantStyles[variant], className)}>
      {Icon ? <Icon className="text-[var(--bb-green)]" size={22} /> : null}
      <strong className={cn("mt-3 block text-3xl font-black", variant === "navy" && "text-white")}>{value}</strong>
      <p className={cn("mt-1 text-sm", variant === "navy" ? "text-white/60" : "text-[var(--bb-muted)]")}>{label}</p>
    </div>
  )
}
