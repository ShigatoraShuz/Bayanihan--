import { MapPin, Users, ChevronRight, Wrench, HandHeart, PackageOpen, Stethoscope, Heart, Clock, Utensils } from "lucide-react"
import { Link } from "react-router-dom"
import type { HelpRequest } from "../../features/bayanihan-core/model/bayanihanCore.model"
import { BahayKuboProgress } from "../BahayKuboProgress/BahayKuboProgress"

const categoryIcons: Record<string, any> = {
  Labor: Wrench,
  Ride: HandHeart,
  Items: PackageOpen,
  Medical: Stethoscope,
  Fundraising: Heart,
  Time: Clock,
  Food: Utensils,
  Other: Users,
}

interface RequestCardProps {
  isSaved?: boolean
  onSave?: (id: string) => void
  request: HelpRequest
}

export function RequestCard({ request }: RequestCardProps) {
  const Icon = categoryIcons[request.category] ?? Users
  
  return (
    <Link to={`/requests/${request.id}`} className="group flex items-center gap-6 border-b border-[var(--bb-border)] py-6 last:border-0 hover:bg-[var(--bb-surface)] transition-colors rounded-xl px-2">
      {/* Left Icon */}
      <div className="grid size-16 shrink-0 place-items-center rounded-full bg-[var(--bb-cream)] text-[var(--bb-green)]">
        <Icon size={24} strokeWidth={2} />
      </div>

      {/* Middle Content */}
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-black tracking-tight text-[var(--bb-navy)] group-hover:text-[var(--bb-green)] transition-colors truncate">
          {request.title}
        </h3>
        <div className="mt-1.5 flex items-center gap-3 text-sm font-medium text-[var(--bb-muted)]">
          <span className="flex items-center gap-1.5 truncate">
            <MapPin size={14} />
            {request.location}
          </span>
          <span className="text-[var(--bb-border)]">•</span>
          <span className="truncate">
            {new Date(request.dateNeeded).toLocaleDateString("en-PH", { month: "short", day: "numeric" })}
          </span>
        </div>
        <div className="mt-3">
          <span className="inline-flex rounded-full border border-[var(--bb-green)]/30 px-2.5 py-0.5 text-[11px] font-bold text-[var(--bb-green)] uppercase tracking-wider">
            {request.category}
          </span>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex items-center gap-6 shrink-0">
        <div className="hidden sm:block">
          <BahayKuboProgress compact currentVolunteers={request.currentVolunteers} targetVolunteers={request.targetVolunteers} />
        </div>
        <div className="text-right min-w-[70px]">
          <div className="font-black text-[var(--bb-navy)] text-lg">
            {request.currentVolunteers} <span className="text-sm font-bold text-[var(--bb-muted)]">/ {request.targetVolunteers}</span>
          </div>
          <div className="text-[11px] font-bold text-[var(--bb-muted)] uppercase">
            volunteers
          </div>
        </div>
        <div className="text-[var(--bb-navy)] opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
          <ChevronRight size={20} />
        </div>
      </div>
    </Link>
  )
}
