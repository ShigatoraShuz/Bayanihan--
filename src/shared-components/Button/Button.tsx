import type { ButtonHTMLAttributes, ReactNode } from "react"
import { Link } from "react-router-dom"
import { cn } from "../../lib/cn"

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "success" | "danger"

const variants: Record<ButtonVariant, string> = {
  primary: "bg-[var(--bb-green)] text-white hover:bg-[#3f5e3d]",
  secondary: "bg-[var(--bb-navy)] text-white hover:bg-[#203c53]",
  ghost: "border border-[var(--bb-border)] bg-transparent text-[var(--bb-navy)] hover:bg-white/60",
  outline: "border-2 border-[var(--bb-green)] bg-transparent text-[var(--bb-green)] hover:bg-[var(--bb-green-soft)]",
  success: "bg-[#2e6b3e] text-white hover:bg-[#235432]",
  danger: "bg-[#b33a3a] text-white hover:bg-[#8f2e2e]",
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: ButtonVariant
}

export function Button({ children, className, variant = "primary", ...props }: ButtonProps) {
  return <button className={cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bb-green)] disabled:cursor-not-allowed disabled:opacity-50", variants[variant], className)} {...props}>{children}</button>
}

interface ButtonLinkProps {
  children: ReactNode
  className?: string
  to: string
  variant?: ButtonVariant
}

export function ButtonLink({ children, className, to, variant = "primary" }: ButtonLinkProps) {
  return <Link className={cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bb-green)]", variants[variant], className)} to={to}>{children}</Link>
}
