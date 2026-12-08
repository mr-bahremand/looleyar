import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const sizes = {
  sm: "h-11 gap-2 px-5",
  md: "h-12 gap-2.5 px-6",
  lg: "h-14 gap-2.5 px-7",
  xl: "h-16 gap-3 px-8",
} as const;

const iconSizes = {
  sm: "size-4",
  md: "size-5",
  lg: "size-5",
  xl: "size-6",
} as const;

const numberSizes = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-lg",
} as const;

type CallButtonProps = {
  variant?: "primary" | "inverse";
  size?: keyof typeof sizes;
  label?: string;
  className?: string;
};

export function CallButton({
  variant = "primary",
  size = "lg",
  label = "تماس فوری",
  className,
}: CallButtonProps) {
  return (
    <a
      href={`tel:${site.phoneTel}`}
      aria-label={`تماس فوری با ${site.name} — ${site.phoneDisplay}`}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-full transition-colors",
        sizes[size],
        variant === "primary"
          ? "bg-cta font-bold text-white shadow-soft hover:bg-cta/90"
          : "bg-white font-bold text-primary shadow-soft hover:bg-white/90",
        className
      )}
    >
      <Phone className={cn("shrink-0", iconSizes[size])} aria-hidden />
      {size === "sm" ? (
        <span dir="ltr" className={cn("font-black", numberSizes[size])}>
          {site.phoneDisplay}
        </span>
      ) : (
        <span className="inline-flex flex-col items-start gap-0.5 leading-none">
          <span className="text-xs font-semibold opacity-80">{label}</span>
          <span dir="ltr" className={cn("font-black", numberSizes[size])}>
            {site.phoneDisplay}
          </span>
        </span>
      )}
    </a>
  );
}