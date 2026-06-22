import { Bell, Home, LayoutDashboard, ListTodo, LogIn, Plus, UserRound } from "lucide-react"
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

interface SideNavigationProps {
  className?: string
}

export function SideNavigation({ className }: SideNavigationProps) {
  return (
    <aside className={cn("flex w-64 flex-col gap-1 rounded-2xl bg-[var(--bb-surface)] p-4 shadow-[var(--bb-shadow)]", className)}>
      {links.map(({ label, to }) => (
        <NavLink key={to} to={to} className={({ isActive }) => cn("flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-[var(--bb-navy)] transition hover:bg-[var(--bb-green-soft)]", isActive && "bg-[var(--bb-green-soft)] text-[var(--bb-green)]")}>
          {label}
        </NavLink>
      ))}
    </aside>
  )
}
