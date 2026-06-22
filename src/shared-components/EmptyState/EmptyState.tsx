import type { ReactNode } from "react"
import { cn } from "../../lib/cn"

interface EmptyStateProps {
  title: string
  message: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({ action, className, icon, message, title }: EmptyStateProps) {
  return (
    <div className={cn("py-20 text-center", className)}>
      {icon ? <div className="mx-auto mb-4 text-[var(--bb-green)]">{icon}</div> : null}
      <h2 className="text-xl font-black text-[var(--bb-navy)]">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-[var(--bb-muted)]">{message}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  )
}
