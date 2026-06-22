import type { HTMLAttributes, ReactNode } from "react"
import { cn } from "../../lib/cn"

type CardVariant = "plain" | "elevated" | "cream" | "navy" | "bordered"

const variants: Record<CardVariant, string> = {
  plain: "bg-[var(--bb-surface)]",
  elevated: "bg-[var(--bb-surface)] shadow-[var(--bb-shadow)]",
  cream: "bg-[var(--bb-cream)]",
  navy: "bg-[var(--bb-navy)] text-white",
  bordered: "bg-[var(--bb-surface)] border border-[var(--bb-border)]",
}

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: CardVariant
}

export function Card({ children, className, variant = "plain", ...props }: CardProps) {
  return <div className={cn("rounded-2xl p-5", variants[variant], className)} {...props}>{children}</div>
}
