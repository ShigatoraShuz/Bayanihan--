import type { HTMLAttributes } from "react"
import { cn } from "../../lib/cn"

interface AvatarInfo {
  name: string
  imageUrl?: string
}

interface AvatarStackProps extends HTMLAttributes<HTMLDivElement> {
  avatars: AvatarInfo[]
  max?: number
  size?: "sm" | "md" | "lg"
}

const sizeMap = {
  sm: "size-7 text-[10px] -ml-2 first:ml-0",
  md: "size-9 text-xs -ml-2.5 first:ml-0",
  lg: "size-11 text-sm -ml-3 first:ml-0",
}

const overflowMap = {
  sm: "size-7 text-[10px] -ml-2",
  md: "size-9 text-xs -ml-2.5",
  lg: "size-11 text-sm -ml-3",
}

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
}

const bgColors = ["#536d4b", "#98684a", "#132b3f", "#d6b55b", "#b33a3a", "#425963"]

export function AvatarStack({ avatars, className, max = 4, size = "md", ...props }: AvatarStackProps) {
  const visible = avatars.slice(0, max)
  const overflow = avatars.length - max
  return (
    <div className={cn("flex items-center", className)} {...props}>
      {visible.map((avatar, index) => (
        <div
          key={index}
          className={cn(
            "relative flex shrink-0 items-center justify-center rounded-full border-2 border-[var(--bb-surface)] font-bold text-white",
            sizeMap[size],
          )}
          style={{ backgroundColor: bgColors[index % bgColors.length] }}
          title={avatar.name}
        >
          {avatar.imageUrl ? (
            <img src={avatar.imageUrl} alt={avatar.name} className="size-full rounded-full object-cover" />
          ) : (
            initials(avatar.name)
          )}
        </div>
      ))}
      {overflow > 0 ? (
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-full border-2 border-[var(--bb-surface)] bg-[var(--bb-muted)] font-bold text-white",
            overflowMap[size],
          )}
          title={`${overflow} more`}
        >
          +{overflow}
        </div>
      ) : null}
    </div>
  )
}
