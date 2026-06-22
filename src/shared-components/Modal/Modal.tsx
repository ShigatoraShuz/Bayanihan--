import { useEffect, type ReactNode } from "react"
import { X } from "lucide-react"

interface ModalProps { children: ReactNode; onClose: () => void; open: boolean; title: string }

export function Modal({ children, onClose, open, title }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose() }
    document.addEventListener("keydown", closeOnEscape)
    return () => document.removeEventListener("keydown", closeOnEscape)
  }, [onClose, open])
  if (!open) return null
  return <div className="fixed inset-0 z-50 grid place-items-center bg-[var(--bb-navy)]/65 p-4" role="presentation" onMouseDown={onClose}><section className="max-h-[90vh] w-full max-w-lg overflow-auto rounded-[2rem] bg-[var(--bb-surface)] p-6 shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => event.stopPropagation()}><div className="mb-6 flex items-center justify-between"><h2 id="modal-title" className="text-2xl font-black">{title}</h2><button onClick={onClose} className="grid size-10 place-items-center rounded-xl hover:bg-[var(--bb-cream)]" aria-label="Close modal"><X size={20} /></button></div>{children}</section></div>
}
