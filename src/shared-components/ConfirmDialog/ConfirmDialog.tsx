import { useEffect } from "react"
import { AlertTriangle } from "lucide-react"
import { Button } from "../Button/Button"

interface ConfirmDialogProps {
  cancelLabel?: string
  confirmLabel?: string
  message: string
  onCancel: () => void
  onConfirm: () => void
  open: boolean
  title: string
  variant?: "default" | "danger"
}

export function ConfirmDialog({
  cancelLabel = "Cancel",
  confirmLabel = "Confirm",
  message,
  onCancel,
  onConfirm,
  open,
  title,
  variant = "default",
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCancel()
    }
    document.addEventListener("keydown", closeOnEscape)
    return () => document.removeEventListener("keydown", closeOnEscape)
  }, [onCancel, open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-[var(--bb-navy)]/65 p-4"
      role="presentation"
      onMouseDown={onCancel}
    >
      <section
        className="w-full max-w-md rounded-[2rem] bg-[var(--bb-surface)] p-6 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-4">
          <span
            className={`grid size-12 shrink-0 place-items-center rounded-full ${
              variant === "danger"
                ? "bg-[#fef2f2] text-[#b33a3a]"
                : "bg-[var(--bb-green-soft)] text-[var(--bb-green)]"
            }`}
          >
            <AlertTriangle size={22} />
          </span>
          <div>
            <h2 id="confirm-title" className="text-xl font-black text-[var(--bb-navy)]">
              {title}
            </h2>
            <p className="mt-1 text-sm leading-6 text-[var(--bb-muted)]">{message}</p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant={variant === "danger" ? "danger" : "primary"} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </section>
    </div>
  )
}
