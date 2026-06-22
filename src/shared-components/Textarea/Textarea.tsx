import { useId, type TextareaHTMLAttributes } from "react"
import { cn } from "../../lib/cn"

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: string
}

export function Textarea({ className, error, id: externalId, label, ...props }: TextareaProps) {
  const generatedId = useId()
  const id = externalId ?? generatedId
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="field-label">{label}</label>
      <textarea
        id={id}
        className={cn(
          "field min-h-24 resize-y",
          error && "border-[#b33a3a] focus:border-[#b33a3a] focus:shadow-[0_0_0_3px_rgba(179,58,58,0.12)]",
          className,
        )}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error ? <p id={`${id}-error`} className="text-xs font-semibold text-[#b33a3a]" role="alert">{error}</p> : null}
    </div>
  )
}
