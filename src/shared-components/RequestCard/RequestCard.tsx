import { Bookmark, CalendarDays, Eye, MapPin, Users } from "lucide-react"
import { Link } from "react-router-dom"
import type { HelpRequest } from "../../features/bayanihan-core/model/bayanihanCore.model"
import { BahayKuboProgress } from "../BahayKuboProgress/BahayKuboProgress"
import { cn } from "../../lib/cn"

const urgencyColors: Record<string, string> = {
  Low: "bg-[var(--bb-green)] text-white",
  Medium: "bg-[var(--bb-yellow)] text-[var(--bb-navy)]",
  High: "bg-[var(--bb-brown)] text-white",
  Urgent: "bg-[#b33a3a] text-white",
}

const statusColors: Record<string, string> = {
  Open: "bg-[var(--bb-green-soft)] text-[var(--bb-green)]",
  "Almost Complete": "bg-[var(--bb-navy)]/10 text-[var(--bb-navy)]",
  Completed: "bg-[var(--bb-navy)]/10 text-[var(--bb-navy)]",
  Urgent: "bg-[#b33a3a]/10 text-[#b33a3a]",
}

interface RequestCardProps {
  isSaved?: boolean
  onSave?: (id: string) => void
  request: HelpRequest
}

export function RequestCard({ isSaved = false, onSave, request }: RequestCardProps) {
  return (
    <article className="grid gap-5 border-b border-[var(--bb-border)] py-6 last:border-0 sm:grid-cols-[1fr_220px] sm:items-start">
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[var(--bb-green-soft)] px-3 py-1 text-xs font-bold text-[var(--bb-green)]">{request.category}</span>
          <span className={cn("rounded-full px-3 py-1 text-xs font-bold", urgencyColors[request.urgency] ?? "bg-[var(--bb-muted)] text-white")}>{request.urgency}</span>
          {request.status === "Urgent" && request.urgency !== "Urgent" ? (
            <span className={cn("rounded-full px-3 py-1 text-xs font-bold", statusColors[request.status] ?? "")}>{request.status}</span>
          ) : request.status !== request.urgency ? (
            <span className={cn("rounded-full px-3 py-1 text-xs font-bold", statusColors[request.status] ?? "")}>{request.status}</span>
          ) : null}
          {onSave ? (
            <button type="button" className="ml-auto grid size-9 place-items-center rounded-full border border-[var(--bb-border)] text-[var(--bb-green)] hover:bg-[var(--bb-green-soft)]" onClick={() => onSave(request.id)} aria-label={isSaved ? "Remove saved request" : "Save request"}>
              <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
            </button>
          ) : null}
        </div>
        <Link to={`/requests/${request.id}`} className="text-xl font-black tracking-tight text-[var(--bb-navy)] hover:text-[var(--bb-green)]">{request.title}</Link>
        <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-6 text-[var(--bb-muted)]">{request.description}</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[var(--bb-muted)]">
          <span className="flex items-center gap-1.5"><MapPin size={14} />{request.location}</span>
          <span className="flex items-center gap-1.5"><CalendarDays size={14} />{new Date(request.dateNeeded).toLocaleDateString("en-PH", { month: "short", day: "numeric" })}</span>
          <span className="flex items-center gap-1.5"><Users size={14} />{request.currentVolunteers}/{request.targetVolunteers} joined</span>
          <Link to={`/requests/${request.id}`} className="ml-auto flex items-center gap-1.5 font-bold text-[var(--bb-green)] hover:underline">
            <Eye size={14} /> View details
          </Link>
        </div>
      </div>
      <BahayKuboProgress compact currentVolunteers={request.currentVolunteers} targetVolunteers={request.targetVolunteers} />
    </article>
  )
}
