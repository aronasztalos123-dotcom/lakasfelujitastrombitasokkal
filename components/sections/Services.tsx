import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Display from "@/components/ui/Display";
import Figure from "@/components/ui/Figure";
import { szolgaltatasok } from "@/data/szolgaltatasok";
import { szovegek } from "@/data/szovegek";

/*
  F1 · alternating bands. Not a 3-up card grid — that is the generic tell, and
  it forces every service down to two sentences and an icon.

  Each band gets a real photograph, three concrete points and, where one exists,
  a real "-tól" price. The image side flips every other band.
*/
export default function Services() {
  return (
    <section id="szolgaltatasok" className="section-y-lg scroll-mt-24">
      <div className="container-site">
        <Reveal className="max-w-2xl">
          <Eyebrow>{szovegek.szolgaltatasok.eyebrow}</Eyebrow>
          <Display className="mt-6" text={szovegek.szolgaltatasok.cim} size="xl" />
        </Reveal>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-32">
          {szolgaltatasok.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={s.slug}>
                <article
                  id={s.slug}
                  className="grid scroll-mt-28 items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-20"
                >
                  <div className={flip ? "md:order-2" : undefined}>
                    <Figure
                      src={s.kep}
                      alt={s.kepAlt}
                      ratio="4/3"
                      className="group border border-line"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="min-w-0">
                    <Eyebrow variant="index" index={String(i + 1).padStart(2, "0")}>
                      {s.rovid}
                    </Eyebrow>

                    <h3 className="display mt-5 text-[1.75rem] sm:text-[2.125rem] lg:text-[2.5rem]">
                      <strong>{s.cim}</strong>
                    </h3>

                    <p className="mt-4 text-slate">{s.leiras}</p>

                    <ul className="mt-7 space-y-3 border-t border-line pt-7">
                      {s.pontok.map((p) => (
                        <li key={p} className="flex gap-3 text-[0.9375rem]">
                          <Check
                            size={17}
                            strokeWidth={2.75}
                            className="mt-1 shrink-0 text-flare-deep"
                            aria-hidden="true"
                          />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                      {s.arTol && (
                        <p className="tnum font-display text-lg font-extrabold">
                          {s.arTol}
                        </p>
                      )}
                      {/* -my-3 py-3 keeps the tap target at 44px without
                          opening a gap in the type rhythm. */}
                      <Link
                        href="/arkalkulator"
                        className="group -my-3 inline-flex min-h-11 items-center gap-2 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-flare-deep"
                      >
                        {szovegek.szolgaltatasok.linkCimke}
                        <ArrowUpRight
                          size={14}
                          strokeWidth={2.5}
                          className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
