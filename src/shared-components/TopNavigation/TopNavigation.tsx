import { Bell, Home, Info, ListTodo, Menu, Plus, Users, X, UserRound } from "lucide-react"
import { useState } from "react"
import { NavLink } from "react-router-dom"
import { cn } from "../../lib/cn"

const links = [
  { label: "Home", to: "/", icon: Home },
  { label: "Requests", to: "/requests", icon: ListTodo },
  { label: "How It Works", to: "/about#how-it-works", icon: Users },
  { label: "About", to: "/about", icon: Info },
] as const

interface TopNavigationProps {
  variant?: "light" | "dark"
}

export function TopNavigation({ variant = "light" }: TopNavigationProps) {
  const [open, setOpen] = useState(false)
  const isDark = variant === "dark"
  
  return (
    <header className={cn("sticky top-0 z-40 border-b", isDark ? "bg-[var(--bb-navy)] border-transparent text-white" : "bg-[var(--bb-cream)] border-[var(--bb-border)] text-[var(--bb-navy)]")}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <NavLink className="flex items-center gap-3 font-black tracking-tight" to="/">
          <div className={cn("flex items-center gap-2", isDark ? "text-white" : "text-[var(--bb-navy)]")}>
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 4L4 16H8V34H32V16H36L20 4Z" fill="currentColor" opacity={isDark ? "0.3" : "0.2"}/>
              <path d="M20 4L4 16H8V34H32V16H36L20 4Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
              <path d="M16 34V22H24V34" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
              <circle cx="12" cy="12" r="2" fill="currentColor"/>
              <circle cx="28" cy="12" r="2" fill="currentColor"/>
            </svg>
            <div className="leading-tight">
              <span className="block text-lg font-black tracking-wide">BAYANIHAN</span>
              <span className={cn("block text-[11px] font-bold tracking-[0.2em] -mt-1", isDark ? "text-[var(--bb-bamboo)]" : "text-[var(--bb-green)]")}>BOARD</span>
            </div>
          </div>
        </NavLink>
        
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => cn("flex items-center gap-2 text-[15px] font-bold transition hover:opacity-100", isDark ? "text-white/80 hover:text-white" : "text-[var(--bb-navy)] hover:text-[var(--bb-green)]", isActive && (isDark ? "text-white" : "text-[var(--bb-green)]"))}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        
        <div className="hidden items-center gap-5 md:flex">
          {isDark ? (
            <div className="flex items-center gap-4">
              <button className="text-white/80 hover:text-white"><Bell size={20} /></button>
              <div className="grid size-10 place-items-center rounded-full bg-[var(--bb-green-soft)] text-[var(--bb-green)] font-bold text-sm">
                JD
              </div>
            </div>
          ) : (
            <>
              <NavLink to="/create" className="flex items-center gap-2 rounded-xl bg-[var(--bb-navy)] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-opacity-90">
                <Plus size={18} />
                New Request
              </NavLink>
              <div className="grid size-10 place-items-center rounded-full border-2 border-[var(--bb-border)] bg-white text-[var(--bb-navy)]">
                <UserRound size={20} strokeWidth={2.5} />
              </div>
            </>
          )}
        </div>

        <button className="grid size-10 place-items-center rounded-xl md:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      
      {open ? (
        <nav className="border-t border-[var(--bb-border)] bg-white px-5 py-4 md:hidden shadow-lg text-[var(--bb-navy)]" aria-label="Mobile navigation">
          {links.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} onClick={() => setOpen(false)} className={({ isActive }) => cn("flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold transition hover:bg-[var(--bb-green-soft)]", isActive && "bg-[var(--bb-green-soft)] text-[var(--bb-green)]")} to={to}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
          <div className="mt-4 border-t border-[var(--bb-border)] pt-4 flex flex-col gap-3">
             <NavLink to="/create" className="flex justify-center items-center gap-2 rounded-xl bg-[var(--bb-navy)] px-5 py-3 text-sm font-bold text-white">
              <Plus size={18} />
              New Request
            </NavLink>
          </div>
        </nav>
      ) : null}
    </header>
  )
}

