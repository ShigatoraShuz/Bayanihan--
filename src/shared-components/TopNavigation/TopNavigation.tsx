import { Bell, Home, LayoutDashboard, ListTodo, LogIn, Menu, Plus, UserRound, X } from "lucide-react"
import { useState } from "react"
import { NavLink } from "react-router-dom"
import { cn } from "../../lib/cn"

const links = [
  { label: "Home", to: "/", icon: Home },
  { label: "Browse", to: "/requests", icon: ListTodo },
  { label: "Create Request", to: "/create", icon: Plus },
  { label: "My Commitments", to: "/commitments", icon: LayoutDashboard },
  { label: "Notifications", to: "/notifications", icon: Bell },
  { label: "Profile", to: "/profile", icon: UserRound },
  { label: "Admin", to: "/admin", icon: LayoutDashboard },
  { label: "Login", to: "/login", icon: LogIn },
] as const

export function TopNavigation() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 bg-[var(--bb-navy)] text-white shadow-lg shadow-[#132b3f]/10">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
        <NavLink className="flex items-center gap-3 font-black tracking-tight" to="/">
          <span className="grid size-9 place-items-center rounded-xl bg-[var(--bb-yellow)] text-[var(--bb-navy)]" aria-hidden="true">BB</span>
          <span>Bayanihan Board</span>
        </NavLink>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map(({ label, to }) => (
            <NavLink key={to} to={to} className={({ isActive }) => cn("rounded-lg px-4 py-2 text-sm font-semibold text-white/70 transition hover:text-white", isActive && "bg-white/10 text-white")}>
              {label}
            </NavLink>
          ))}
        </nav>
        <button className="grid size-10 place-items-center rounded-xl md:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open ? (
        <nav className="border-t border-white/10 px-5 py-4 md:hidden" aria-label="Mobile navigation">
          {links.map(({ label, to }) => (
            <NavLink key={to} onClick={() => setOpen(false)} className={({ isActive }) => cn("flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10", isActive && "bg-white/10 text-white")} to={to}>
              {label}
            </NavLink>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
