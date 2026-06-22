import type { ReactNode } from "react"
import { Navbar } from "../Navbar/Navbar"

interface AppShellProps { children: ReactNode }

export function AppShell({ children }: AppShellProps) {
  return <div className="min-h-screen bg-[var(--bb-cream)]"><Navbar />{children}<footer className="border-t border-[var(--bb-border)] px-5 py-8 text-center text-sm text-[var(--bb-muted)]">Bayanihan Board · Small acts, lifted together.</footer></div>
}
