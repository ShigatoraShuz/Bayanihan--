import { Check } from "lucide-react"
import { cn } from "../../lib/cn"

interface StepperProps {
  steps: string[]
  activeStep: number
  onStepClick?: (step: number) => void
  className?: string
  direction?: "horizontal" | "vertical"
}

export function Stepper({ activeStep, className, onStepClick, steps, direction = "horizontal" }: StepperProps) {
  const isVertical = direction === "vertical"

  return (
    <div className={cn(isVertical ? "flex flex-col gap-6" : "grid grid-cols-4 gap-3", className)}>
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
              "step-segment flex items-center gap-4 text-left transition-all",
              isVertical ? "" : "min-w-0 border-t-4 pt-3",
              isActive && (isVertical ? "text-[var(--bb-navy)] font-black" : "border-[var(--bb-green)] text-[var(--bb-navy)]"),
              isCompleted && (isVertical ? "text-[var(--bb-navy)] font-bold opacity-90" : "border-[var(--bb-green)] text-[var(--bb-navy)] opacity-90"),
              !isActive && !isCompleted && (isVertical ? "text-[var(--bb-muted)]" : "border-[var(--bb-border)] text-[var(--bb-muted)]"),
              isClickable && "cursor-pointer hover:opacity-80",
              !isClickable && "cursor-default",
            )}
          >
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full text-sm font-black transition-colors sm:size-10",
                (isActive || isCompleted) ? "bg-[var(--bb-green)] text-white" : "bg-[var(--bb-border)] text-[var(--bb-muted)]",
              )}
            >
              {isCompleted ? <Check size={16} /> : step}
            </span>
            <span className={cn("overflow-hidden text-ellipsis whitespace-nowrap text-base", isVertical ? (isActive ? "font-black text-lg" : "font-bold") : "font-bold sm:text-base")}>
              {label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
