import type { ReactNode } from "react"
import { TopNavigation } from "../TopNavigation/TopNavigation"
import { SideNavigation } from "../SideNavigation/SideNavigation"
import { cn } from "../../lib/cn"

interface AppShellProps {
  children: ReactNode
  sidebar?: boolean
  className?: string
  navVariant?: "light" | "dark"
}

export function AppShell({ children, className, sidebar = false, navVariant = "light" }: AppShellProps) {
  if (sidebar) {
    return (
      <div className="min-h-screen bg-[var(--bb-cream)] flex">
        <SideNavigation className="hidden lg:flex w-[280px] shrink-0 border-r border-[var(--bb-border)] min-h-screen sticky top-0" />
        <div className="flex-1 flex flex-col min-w-0">
          <div className="lg:hidden block">
            <TopNavigation variant={navVariant} />
          </div>
          <main className={cn("flex-1 p-5 lg:p-10", className)}>
            {children}
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bb-cream)] flex flex-col">
      <TopNavigation variant={navVariant} />
      <div className={cn("mx-auto max-w-7xl px-5 py-8 lg:px-8 w-full flex-1", className)}>
        <main className="min-w-0 flex-1 mx-auto w-full">{children}</main>
      </div>
      <footer className="border-t border-[var(--bb-border)] px-5 py-8 text-center text-sm text-[var(--bb-muted)]">
        Bayanihan Board · Small acts, lifted together.
      </footer>
    </div>
  )
}
