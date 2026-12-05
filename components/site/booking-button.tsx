import { consultationEmailHref } from "@/lib/site-config"
import { cn } from "@/lib/utils"

type BookingButtonProps = {
  variant?: "solid" | "outline"
  className?: string
  label?: string
}

export function BookingButton({
  variant = "solid",
  className,
  label = "Demande de consultation",
}: BookingButtonProps) {
  return (
    <a
      href={consultationEmailHref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        variant === "solid"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "border border-primary/40 text-foreground hover:bg-secondary",
        className,
      )}
    >
      {label}
    </a>
  )
}
