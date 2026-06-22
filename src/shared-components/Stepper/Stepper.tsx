import { Check } from "lucide-react"
import { cn } from "../../lib/cn"

interface StepperProps {
  steps: string[]
  activeStep: number
  onStepClick?: (step: number) => void
  className?: string
}

export function Stepper({ activeStep, className, onStepClick, steps }: StepperProps) {
  return (
    <div className={cn("grid grid-cols-4 gap-3", className)}>
      {steps.map((label, index) => {
        const step = index + 1
        const isActive = step === activeStep
        const isCompleted = step < activeStep
        const isClickable = step < activeStep && onStepClick

        return (
          <button
            key={label}
            type="button"
            disabled={!isClickable}
            tabIndex={isClickable ? 0 : -1}
            onClick={() => isClickable && onStepClick(step)}
            className={cn(
              "step-segment flex min-w-0 items-center gap-3 border-t-4 pt-3 text-left transition-all",
              isActive && "step-segment-active border-[var(--bb-green)] text-[var(--bb-navy)]",
              isCompleted && "border-[var(--bb-green)] text-[var(--bb-navy)] opacity-90",
              !isActive && !isCompleted && "border-[var(--bb-border)] text-[var(--bb-muted)]",
              isClickable && "cursor-pointer hover:opacity-80",
              !isClickable && "cursor-default",
            )}
          >
            <span
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full text-xs font-black transition-colors sm:size-8",
                (isActive || isCompleted) ? "bg-[var(--bb-green)] text-white" : "bg-[var(--bb-border)] text-[var(--bb-muted)]",
              )}
            >
              {isCompleted ? <Check size={14} /> : step}
            </span>
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm font-bold sm:text-base">
              {label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
