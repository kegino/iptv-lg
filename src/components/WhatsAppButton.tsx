import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-md transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary:
    "bg-primary text-primary-foreground shadow-glow hover:bg-[#F43F5E]",
  secondary:
    "bg-secondary text-secondary-foreground border border-rose-500/30 hover:border-rose-400/60 hover:bg-[#311824]",
  whatsapp:
    "bg-whatsapp text-whatsapp-foreground hover:brightness-110 shadow-[0_12px_32px_-12px_rgba(34,197,94,0.5)]",
  ghost:
    "border border-rose-500/20 text-foreground hover:border-rose-400/50 hover:bg-rose-500/10",
};

const sizes = {
  sm: "px-3.5 py-2 text-xs sm:text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-sm sm:text-base",
};

export function WhatsAppButton({
  href,
  keyword = "IPTV LG",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-4 sm:size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
