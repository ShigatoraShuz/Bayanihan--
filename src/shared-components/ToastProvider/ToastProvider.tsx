import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react"
import { Toast } from "../Toast/Toast"

type ToastType = "success" | "error" | "info"

interface ToastItem {
  id: string
  message: string
  type: ToastType
}

interface ToastContextValue {
  addToast: (toast: { message: string; type: ToastType }) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

// eslint-disable-next-line react-refresh/only-export-components
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error("useToast must be used within a ToastProvider")
  return ctx
}

interface ToastProviderProps {
  children: ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const counter = useRef(0)

  const addToast = useCallback(({ message, type }: { message: string; type: ToastType }) => {
    counter.current += 1
    const id = String(counter.current)
    setToasts((prev) => [...prev, { id, message, type }])
  }, [])

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3" aria-label="Notifications">
        {toasts.map((toast) => (
          <Toast key={toast.id} id={toast.id} message={toast.message} onDismiss={dismiss} type={toast.type} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}
