import type { ReactNode } from "react";
import Eyebrow from "@/components/ui/Eyebrow";
import Display from "@/components/ui/Display";

/*
  Compact dark fold for interior pages. Deliberately quieter than the homepage
  hero — no photograph, no parallax, no counter — so nothing on an interior
  page competes with the front door.
*/
export default function PageHero({
  eyebrow,
  cim,
  lead,
  children,
}: {
  eyebrow?: string;
  /** Supports the *emphasis* and | line-break marks. */
  cim: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_88%_10%,rgba(63,196,210,0.14),transparent_58%)]"
      />
      <div className="container-site relative pb-14 pt-32 md:pb-20 md:pt-40">
        {eyebrow && (
          <Eyebrow tone="onDark" variant="rule">
            {eyebrow}
          </Eyebrow>
        )}
        <Display as="h1" text={cim} size="xl" className="mt-6 max-w-4xl text-paper" />
        {lead && <p className="mt-6 max-w-2xl text-mist md:text-lg">{lead}</p>}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
