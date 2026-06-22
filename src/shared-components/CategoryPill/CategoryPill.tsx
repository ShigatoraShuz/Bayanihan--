import type { ButtonHTMLAttributes, ReactNode } from "react"
import { cn } from "../../lib/cn"

interface CategoryPillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  children: ReactNode
}

export function CategoryPill({ active = false, children, className, ...props }: CategoryPillProps) {
  return (
    <button
      type="button"
      className={cn(
        "filter-pill",
        active && "filter-pill-active",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
