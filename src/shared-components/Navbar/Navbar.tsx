import { Bell, Menu, Plus, X } from "lucide-react"
import { useState } from "react"
import { NavLink } from "react-router-dom"
import { cn } from "../../lib/cn"

const links = [
  ["Browse", "/requests"],
  ["My commitments", "/commitments"],
  ["Profile", "/profile"],
] as const

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 bg-[var(--bb-navy)] text-white shadow-lg shadow-[#132b3f]/10">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
        <NavLink className="flex items-center gap-3 font-black tracking-tight" to="/">
          <span className="grid size-9 place-items-center rounded-xl bg-[var(--bb-yellow)] text-[var(--bb-navy)]" aria-hidden="true">BB</span>
          <span>Bayanihan Board</span>
        </NavLink>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map(([label, to]) => <NavLink key={to} to={to} className={({ isActive }) => cn("rounded-lg px-4 py-2 text-sm font-semibold text-white/70 transition hover:text-white", isActive && "bg-white/10 text-white")}>{label}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <NavLink className="grid size-10 place-items-center rounded-xl text-white/80 hover:bg-white/10" to="/notifications" aria-label="Notifications"><Bell size={19} /></NavLink>
          <NavLink className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--bb-yellow)] px-4 text-sm font-black text-[var(--bb-navy)]" to="/create"><Plus size={17} /> Post a request</NavLink>
        </div>
        <button className="grid size-10 place-items-center rounded-xl md:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      </div>
      {open ? <nav className="border-t border-white/10 px-5 py-4 md:hidden" aria-label="Mobile navigation">{[...links, ["Notifications", "/notifications"], ["Post a request", "/create"]] .map(([label, to]) => <NavLink key={to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold text-white/80 hover:bg-white/10" to={to}>{label}</NavLink>)}</nav> : null}
    </header>
  )
}
