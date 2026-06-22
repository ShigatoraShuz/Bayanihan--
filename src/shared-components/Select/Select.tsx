import { useId, type SelectHTMLAttributes } from "react"
import { cn } from "../../lib/cn"

interface SelectOption {
  label: string
  value: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  error?: string
  options: SelectOption[]
  placeholder?: string
}

export function Select({ className, error, id: externalId, label, options, placeholder, ...props }: SelectProps) {
  const generatedId = useId()
  const id = externalId ?? generatedId
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="field-label">{label}</label>
      <select
        id={id}
        className={cn(
          "field appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat",
          "bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20fill%3D%22none%22%20stroke%3D%22%23132b3f%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M4%206l4%204%204-4%22%2F%3E%3C%2Fsvg%3E')]",
          error && "border-[#b33a3a] focus:border-[#b33a3a] focus:shadow-[0_0_0_3px_rgba(179,58,58,0.12)]",
          className,
        )}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
      {error ? <p id={`${id}-error`} className="text-xs font-semibold text-[#b33a3a]" role="alert">{error}</p> : null}
    </div>
  )
}
