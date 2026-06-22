import { cn } from "../../lib/cn"

interface BahayKuboProgressProps {
  compact?: boolean
  currentVolunteers: number
  showLabels?: boolean
  targetVolunteers: number
}

export function BahayKuboProgress({ compact = false, currentVolunteers, showLabels = true, targetVolunteers }: BahayKuboProgressProps) {
  const total = Math.max(1, targetVolunteers)
  const current = Math.min(currentVolunteers, total)
  const progress = Math.round((current / total) * 100)
  const lift = 22 - progress * 0.14
  const state = progress === 100 ? "Lifted high" : progress >= 60 ? "Almost there" : progress >= 25 ? "Getting help" : "Just posted"
  return (
    <div className={cn("relative overflow-hidden rounded-[2rem] bg-[#efe3c8]", compact ? "p-3" : "p-5 sm:p-7")}>
      <svg viewBox="0 0 520 300" className={cn("w-full", compact ? "h-32" : "h-56 sm:h-64")} role="img" aria-label={`${progress}% complete, ${current} of ${total} volunteers`}>
        <defs><pattern id="habi" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 12h24M12 0v24" stroke="#cdb68b" strokeWidth="2" opacity=".45" /></pattern></defs>
        <rect width="520" height="300" rx="26" fill="url(#habi)" />
        <g transform={`translate(0 ${lift})`}>
          <path d="M170 115 260 55l90 60" fill="#8f6346" stroke="#132b3f" strokeWidth="7" strokeLinejoin="round" />
          <path d="M187 112h146v88H187z" fill="#f8f0df" stroke="#132b3f" strokeWidth="7" />
          <path d="M246 145h32v55h-32zM207 138h24v25h-24zM292 138h24v25h-24z" fill="#536d4b" stroke="#132b3f" strokeWidth="5" />
          <path d="M205 200v28m110-28v28" stroke="#8f6346" strokeWidth="8" strokeLinecap="round" />
        </g>
        {Array.from({ length: total }, (_, index) => {
          const y = 224 + (index % 2) * 12
          const active = index < current
          return <g key={index}><path d={`M${70 + index * (380 / Math.max(total - 1, 1))} ${y - 22}v42`} stroke={active ? "#536d4b" : "#c7bda9"} strokeWidth="8" strokeLinecap="round" /><path d={`M45 ${y}h430`} stroke={active ? "#b58a52" : "#d3c7b3"} strokeWidth={active ? "7" : "4"} strokeLinecap="round" opacity={active ? .95 : .45} /></g>
        })}
      </svg>
      {showLabels ? <div className="flex items-end justify-between gap-4"><div><p className="text-sm font-black text-[var(--bb-green)]">{state}</p><p className="text-xs text-[var(--bb-muted)]">{current} of {total} neighbors joined</p></div><strong className="text-2xl text-[var(--bb-navy)]">{progress}%</strong></div> : null}
    </div>
  )
}
