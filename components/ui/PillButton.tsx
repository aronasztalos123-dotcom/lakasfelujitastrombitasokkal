import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "flare" | "ink" | "ghostDark" | "ghostLight";

/* Every pairing here is in the verified matrix:
   flare fill + ink label 5.70:1 · ink fill + white 18.98:1 */
const variants: Record<Variant, string> = {
  flare: "bg-flare text-ink hover:bg-flare-bright",
  ink: "bg-ink text-paper hover:bg-ink-raised",
  ghostDark: "border border-white/25 text-paper hover:border-flare",
  ghostLight: "border border-line text-text hover:border-ink",
};

const chips: Record<Variant, string> = {
  flare: "bg-ink/15 text-ink",
  ink: "bg-white/20 text-paper",
  ghostDark: "bg-flare text-ink",
  ghostLight: "bg-flare text-ink",
};

/**
 * The site's one button shape: a pill with a round chip on the trailing edge.
 * Transitions name their properties — never `all`. Hover lift is 2px, no scale.
 */
export default function PillButton({
  href,
  children,
  variant = "flare",
  icon,
  size = "md",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  /** Replaces the trailing arrow, e.g. a phone glyph. */
  icon?: React.ReactNode;
  size?: "md" | "lg";
  className?: string;
}) {
  const external = href.startsWith("tel:") || href.startsWith("mailto:");
  const Tag = external ? "a" : Link;

  return (
    <Tag
      href={href}
      className={cn(
        "group/pill inline-flex items-center justify-center gap-2.5 rounded-pill font-display font-bold whitespace-nowrap",
        "transition-[background-color,border-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5",
        size === "lg" ? "px-7 py-4 text-[0.9375rem]" : "px-5 py-3 text-sm",
        variant === "flare" &&
          "hover:shadow-[0_12px_30px_-12px_rgba(11,108,124,0.55)]",
        variants[variant],
        className,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "grid shrink-0 place-items-center rounded-full transition-transform duration-300 ease-out group-hover/pill:translate-x-0.5",
          size === "lg" ? "h-6 w-6" : "h-5 w-5",
          chips[variant],
        )}
      >
        {icon ?? <ArrowRight size={size === "lg" ? 14 : 12} strokeWidth={2.75} />}
      </span>
    </Tag>
  );
}
