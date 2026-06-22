import { useEffect } from "react"
import { CheckCircle, Info, X, XCircle } from "lucide-react"
import { cn } from "../../lib/cn"

type ToastType = "success" | "error" | "info"

interface ToastProps {
  id: string
  message: string
  onDismiss: (id: string) => void
  type: ToastType
}

const typeStyles: Record<ToastType, string> = {
  success: "border-l-[var(--bb-green)] bg-[var(--bb-green-soft)] text-[var(--bb-green)]",
  error: "border-l-[#b33a3a] bg-[#fef2f2] text-[#b33a3a]",
  info: "border-l-[var(--bb-navy)] bg-[var(--bb-surface)] text-[var(--bb-navy)]",
}

const icons: Record<ToastType, typeof CheckCircle> = {
  success: CheckCircle,
  error: XCircle,
  info: Info,
}

export function Toast({ id, message, onDismiss, type }: ToastProps) {
  const Icon = icons[type]

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(id), 4000)
    return () => clearTimeout(timer)
  }, [id, onDismiss])

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border-l-4 bg-white p-4 shadow-lg ring-1 ring-black/5 transition-all duration-300",
        typeStyles[type],
      )}
      role="alert"
      aria-live="polite"
    >
      <Icon size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
      <p className="flex-1 text-sm font-semibold">{message}</p>
      <button
        type="button"
        onClick={() => onDismiss(id)}
        className="grid size-6 shrink-0 place-items-center rounded-md hover:bg-black/5"
        aria-label="Dismiss notification"
      >
        <X size={14} />
      </button>
    </div>
  )
}
