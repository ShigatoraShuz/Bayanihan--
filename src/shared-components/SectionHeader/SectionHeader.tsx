import type { ReactNode } from "react"
import { cn } from "../../lib/cn"

interface SectionHeaderProps {
  label?: string
  title: string
  action?: ReactNode
  className?: string
}

export function SectionHeader({ action, className, label, title }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <div>
        {label ? <p className="section-label">{label}</p> : null}
        <h2 className="section-title">{title}</h2>
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  )
}
