import type { ReactNode } from "react"
import { TopNavigation } from "../TopNavigation/TopNavigation"
import { SideNavigation } from "../SideNavigation/SideNavigation"
import { cn } from "../../lib/cn"

interface AppShellProps {
  children: ReactNode
  sidebar?: boolean
  className?: string
}

export function AppShell({ children, className, sidebar = false }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[var(--bb-cream)]">
      <TopNavigation />
      <div className={cn("mx-auto max-w-7xl px-5 py-8 lg:px-8", sidebar && "flex gap-8", className)}>
        {sidebar ? <SideNavigation className="hidden shrink-0 lg:flex" /> : null}
        <main className={cn("min-w-0 flex-1", sidebar ? "" : "mx-auto")}>{children}</main>
      </div>
      <footer className="border-t border-[var(--bb-border)] px-5 py-8 text-center text-sm text-[var(--bb-muted)]">Bayanihan Board · Small acts, lifted together.</footer>
    </div>
  )
}
