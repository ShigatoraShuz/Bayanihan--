import { Bookmark, CalendarDays, MapPin } from "lucide-react"
import { Link } from "react-router-dom"
import type { HelpRequest } from "../../features/bayanihan-core/model/bayanihanCore.model"
import { BahayKuboProgress } from "../BahayKuboProgress/BahayKuboProgress"

interface RequestCardProps { isSaved?: boolean; onSave?: (id: string) => void; request: HelpRequest }

export function RequestCard({ isSaved = false, onSave, request }: RequestCardProps) {
  return <article className="grid gap-5 border-b border-[var(--bb-border)] py-6 last:border-0 sm:grid-cols-[1fr_220px] sm:items-center">
    <div><div className="mb-3 flex flex-wrap items-center gap-2"><span className="rounded-full bg-[var(--bb-green-soft)] px-3 py-1 text-xs font-bold text-[var(--bb-green)]">{request.category}</span><span className="text-xs font-bold text-[var(--bb-brown)]">{request.urgency}</span>{request.status !== request.urgency ? <span className="text-xs font-bold text-[var(--bb-muted)]">{request.status}</span> : null}{onSave ? <button type="button" className="ml-auto grid size-9 place-items-center rounded-full border border-[var(--bb-border)] hover:bg-[var(--bb-green-soft)]" onClick={() => onSave(request.id)} aria-label={isSaved ? "Remove saved request" : "Save request"}><Bookmark size={16} fill={isSaved ? "currentColor" : "none"}/></button> : null}</div><Link to={`/requests/${request.id}`} className="text-xl font-black tracking-tight text-[var(--bb-navy)] hover:text-[var(--bb-green)]">{request.title}</Link><p className="mt-2 max-w-xl text-sm leading-6 text-[var(--bb-muted)]">{request.description}</p><div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[var(--bb-muted)]"><span className="flex items-center gap-1.5"><MapPin size={14} />{request.location}</span><span className="flex items-center gap-1.5"><CalendarDays size={14} />{new Date(request.dateNeeded).toLocaleDateString("en-PH", { month: "short", day: "numeric" })}</span></div></div>
    <BahayKuboProgress compact currentVolunteers={request.currentVolunteers} targetVolunteers={request.targetVolunteers} />
  </article>
}
