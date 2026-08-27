import { cn } from "@/lib/cn";

/*
  A KIOSZTÁS-JEL — a site egyetlen díszítése.

  Mielőtt egy burkoló egyetlen lapot lerakna, kihúz egy vonalat és tesz rá egy
  állomásjelet: innen indul a sor, ide esik a vágás. Ez a jel az: egy hajszálnyi
  vízszintes vonal, rajta egy rövid függőleges tick, ott, ahol a szakasz kezdődik.

  Egyetlen motívum, fegyelmezetten ismételve. Nem lesz belőle keret, minta vagy
  háttérrács — pont az az érv, hogy nem kerül több a lapra, mint amennyi kell.
*/

function Tick({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 22 12"
      width="22"
      height="12"
      className={cn("shrink-0 overflow-visible", className)}
    >
      {/* a kihúzott vonal */}
      <line x1="0" y1="6" x2="22" y2="6" stroke="currentColor" strokeWidth="1" />
      {/* az állomásjel, ahol a szakasz indul */}
      <line x1="3.5" y1="0" x2="3.5" y2="12" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Section label. Three treatments so the same mark does not repeat down the
 * whole page — `mark` carries the set-out tick, `rule` is the quiet version for
 * connective sections, `index` where the section is one of a numbered run.
 */
export default function Eyebrow({
  children,
  tone = "onLight",
  variant = "mark",
  index,
  className,
}: {
  children: React.ReactNode;
  tone?: "onLight" | "onDark";
  variant?: "mark" | "rule" | "index";
  index?: string;
  className?: string;
}) {
  const base =
    "flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em]";
  // flare is not text-safe on white — flare-deep is (6.09:1)
  const color = tone === "onDark" ? "text-steel" : "text-flare-deep";

  return (
    <p className={cn(base, color, className)}>
      {variant === "mark" && (
        <Tick className={tone === "onDark" ? "text-flare" : "text-flare-deep"} />
      )}
      {variant === "rule" && (
        <span
          aria-hidden="true"
          className={cn(
            "h-px w-8 shrink-0",
            tone === "onDark" ? "bg-steel/70" : "bg-flare-deep/50",
          )}
        />
      )}
      {variant === "index" && index && (
        <span className="tnum shrink-0 text-flare">{index}</span>
      )}
      {children}
    </p>
  );
}
