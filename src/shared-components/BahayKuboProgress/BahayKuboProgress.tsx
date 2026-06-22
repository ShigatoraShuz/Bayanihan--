import { cn } from "../../lib/cn"

type BahayKuboSize = "sm" | "md" | "lg"

interface BahayKuboProgressProps {
  currentVolunteers: number
  targetVolunteers: number
  showLabels?: boolean
  compact?: boolean
  size?: BahayKuboSize
}

const sizeConfig: Record<BahayKuboSize, { container: string; svg: string; poleOffsetY: number; poleSpacing: number }> = {
  sm: { container: "p-3", svg: "h-32", poleOffsetY: 228, poleSpacing: 12 },
  md: { container: "p-5 sm:p-7", svg: "h-56 sm:h-64", poleOffsetY: 224, poleSpacing: 14 },
  lg: { container: "p-6 sm:p-8", svg: "h-72 sm:h-80", poleOffsetY: 220, poleSpacing: 16 },
}

const poleColors = ["#536d4b", "#4a6243", "#425938", "#5a7a52", "#3d5235", "#618b58"]

export function BahayKuboProgress({ compact, currentVolunteers, showLabels = true, size: sizeProp, targetVolunteers }: BahayKuboProgressProps) {
  const total = Math.max(1, targetVolunteers)
  const current = Math.min(Math.max(0, currentVolunteers), total)
  const progress = Math.round((current / total) * 100)
  const s = compact ? "sm" : sizeProp ?? "md"
  const cfg = sizeConfig[s]
  const lift = progress * 0.3

  const stage =
    progress >= 100 ? "Lifted High"
    : progress >= 80 ? "Nearly Lifted"
    : progress >= 60 ? "Almost There"
    : progress >= 25 ? "Getting Help"
    : "Just Posted"

  return (
    <div className={cn("relative overflow-hidden rounded-[2rem] bg-[#efe3c8]", cfg.container)}>
      <svg viewBox="0 0 520 300" className={cn("w-full", cfg.svg)} role="img" aria-label={`${progress}% — ${current} of ${total} volunteers`}>
        <defs>
          <pattern id="weave-bg" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M0 12h24M12 0v24" stroke="#cdb68b" strokeWidth="2" opacity=".35" />
          </pattern>
        </defs>

        <rect width="520" height="300" rx="26" fill="url(#weave-bg)" />

        <g style={{ transform: `translateY(-${lift}px)`, transition: "transform 0.6s ease" }} className="motion-reduce:transition-none">
          <path d="M160 130 260 60l100 70" fill="#8f6346" stroke="#132b3f" strokeWidth="6" strokeLinejoin="round" />
          <path d="M145 110 260 45l115 65" fill="none" stroke="#132b3f" strokeWidth="2" opacity=".3" strokeLinejoin="round" />

          <rect x="180" y="125" width="160" height="90" rx="4" fill="#f8f0df" stroke="#132b3f" strokeWidth="5" />

          <rect x="238" y="145" width="44" height="55" rx="3" fill="#536d4b" stroke="#132b3f" strokeWidth="4" />
          <path d="M260 155v35M249 172h22" stroke="#132b3f" strokeWidth="3" opacity=".5" />

          <rect x="193" y="135" width="30" height="28" rx="3" fill="#e4eadb" stroke="#132b3f" strokeWidth="3" />
          <rect x="297" y="135" width="30" height="28" rx="3" fill="#e4eadb" stroke="#132b3f" strokeWidth="3" />

          <rect x="238" y="200" width="44" height="6" rx="2" fill="#132b3f" />

          {current === total ? (
            <g>
              <rect x="165" y="215" width="190" height="8" rx="4" fill="#536d4b" />
              <rect x="175" y="225" width="170" height="6" rx="3" fill="#4a6243" />
              <rect x="185" y="233" width="150" height="4" rx="2" fill="#3d5235" />
            </g>
          ) : null}
        </g>

        {Array.from({ length: total }, (_, index) => {
          const active = index < current
          const x = 60 + index * (400 / Math.max(total - 1, 1))
          const poleColor = poleColors[index % poleColors.length]
          return (
            <g key={index}>
              <line
                x1={x} y1={cfg.poleOffsetY - 30}
                x2={x} y2={cfg.poleOffsetY + 40}
                stroke={active ? poleColor : "#c7bda9"}
                strokeWidth="7"
                strokeLinecap="round"
                style={{ transition: "stroke 0.4s ease" }}
                className="motion-reduce:transition-none"
              />
              <line
                x1={35} y1={cfg.poleOffsetY + index * cfg.poleSpacing}
                x2={485} y2={cfg.poleOffsetY + index * cfg.poleSpacing}
                stroke={active ? "#b58a52" : "#d3c7b3"}
                strokeWidth={active ? "6" : "3"}
                strokeLinecap="round"
                opacity={active ? 0.95 : 0.4}
                style={{ transition: "stroke 0.4s ease, opacity 0.4s ease" }}
                className="motion-reduce:transition-none"
              />
            </g>
          )
        })}
      </svg>

      {showLabels ? (
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-black text-[var(--bb-green)]">{stage}</p>
            <p className="text-xs text-[var(--bb-muted)]">{current} of {total} neighbors joined</p>
          </div>
          <strong className="text-2xl text-[var(--bb-navy)]">{progress}%</strong>
        </div>
      ) : null}
    </div>
  )
}
