import { Home, ListTodo, LayoutDashboard, UserRound, Plus } from "lucide-react"
import { NavLink } from "react-router-dom"
import { cn } from "../../lib/cn"

const links = [
  { label: "Home", to: "/", icon: Home },
  { label: "Requests", to: "/requests", icon: ListTodo },
  { label: "My Commitments", to: "/commitments", icon: LayoutDashboard },
  { label: "Profile", to: "/profile", icon: UserRound },
] as const

interface SideNavigationProps {
  className?: string
}

export function SideNavigation({ className }: SideNavigationProps) {
  return (
    <aside className={cn("flex flex-col bg-[var(--bb-navy)] text-white p-6", className)}>
      <NavLink className="flex items-center gap-3 font-black tracking-tight mb-10" to="/">
        <div className="flex items-center gap-2 text-white">
          <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 4L4 16H8V34H32V16H36L20 4Z" fill="currentColor" opacity="0.3"/>
            <path d="M20 4L4 16H8V34H32V16H36L20 4Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
            <path d="M16 34V22H24V34" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
            <circle cx="12" cy="12" r="2" fill="currentColor"/>
            <circle cx="28" cy="12" r="2" fill="currentColor"/>
          </svg>
          <div className="leading-tight">
            <span className="block text-lg font-black tracking-wide">BAYANIHAN</span>
            <span className="block text-[11px] font-bold tracking-[0.2em] -mt-1 text-[var(--bb-bamboo)]">BOARD</span>
          </div>
        </div>
      </NavLink>

      <nav className="flex flex-col gap-2 flex-1">
        {links.map(({ label, to, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => cn("flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition", isActive ? "bg-white/10 text-white" : "text-white/70 hover:text-white hover:bg-white/5")}>
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto bg-white/5 rounded-2xl p-5 border border-white/10">
        <h3 className="text-lg font-black mb-2 text-white">Need a hand?</h3>
        <p className="text-xs text-white/70 leading-relaxed mb-4">
          Post a clear request and let your neighbors rally around it.
        </p>
        <NavLink to="/create" className="flex items-center justify-center gap-2 rounded-xl bg-[var(--bb-green)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#4a6142] w-full">
          <Plus size={16} />
          Post a request
        </NavLink>
      </div>
    </aside>
  )
}
