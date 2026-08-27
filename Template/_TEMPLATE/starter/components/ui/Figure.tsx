import { cn } from "@/lib/cn";

/**
 * The one image wrapper. Every photo on the site goes through it, so the whole
 * set shares one grade, one radius and one aspect discipline.
 *
 * A plain image tag, not next/image: demo builds hotlink the client's existing
 * photos and next/image would need every host whitelisted. Width/height are
 * explicit so nothing reflows as images land.
 */
export default function Figure({
  src,
  alt,
  ratio = "4/3",
  priority = false,
  className,
  imgClassName,
}: {
  src?: string;
  alt: string;
  ratio?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  if (!src) {
    // Honest empty slot — never a stock photo, never an unmarked grey box.
    return (
      <div
        style={{ aspectRatio: ratio }}
        className={cn(
          "grid place-items-center border border-dashed border-line bg-surface p-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-slate",
          className,
        )}
      >
        {alt}
      </div>
    );
  }

  return (
    <div
      style={{ aspectRatio: ratio }}
      className={cn("overflow-hidden bg-ink-raised", className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn(
          "graded size-full object-cover transition-transform duration-700 ease-out",
          imgClassName,
        )}
      />
    </div>
  );
}
