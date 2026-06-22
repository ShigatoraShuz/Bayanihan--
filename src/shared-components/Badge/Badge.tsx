import type { HTMLAttributes, ReactNode } from "react"
import { cn } from "../../lib/cn"

type BadgeKind = "category" | "urgency" | "status" | "moderation"

type BadgeVariant =
  | { kind: "category"; level: "food" | "health" | "education" | "livelihood" | "shelter" | "other" }
  | { kind: "urgency"; level: "low" | "medium" | "high" | "critical" }
  | { kind: "status"; level: "open" | "in-progress" | "completed" | "cancelled" }
  | { kind: "moderation"; level: "pending" | "approved" | "rejected" | "flagged" }

const kindStyles: Record<BadgeKind, string> = {
  category: "bg-[var(--bb-green-soft)] text-[var(--bb-green)]",
  urgency: "text-white",
  status: "bg-[var(--bb-navy)]/10 text-[var(--bb-navy)]",
  moderation: "text-white",
}

const levelStyles: Record<string, string> = {
  food: "",
  health: "",
  education: "",
  livelihood: "",
  shelter: "",
  other: "",
  low: "bg-[var(--bb-green)]",
  medium: "bg-[var(--bb-yellow)] text-[var(--bb-navy)]",
  high: "bg-[var(--bb-brown)]",
  critical: "bg-[#b33a3a]",
  open: "",
  "in-progress": "",
  completed: "",
  cancelled: "",
  pending: "bg-[var(--bb-yellow)] text-[var(--bb-navy)]",
  approved: "bg-[var(--bb-green)]",
  rejected: "bg-[#b33a3a]",
  flagged: "bg-[#b33a3a]",
}

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode
  variant: BadgeVariant
}

export function Badge({ children, className, variant, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3 py-1 text-xs font-bold",
        kindStyles[variant.kind],
        levelStyles[variant.level],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
