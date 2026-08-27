import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Display from "@/components/ui/Display";
import { kockazatok, igeretek } from "@/data/kontakt";
import { szovegek } from "@/data/szovegek";

/*
  The problem beat — the section most trade sites skip, and the reason they
  read as brochures. Names what actually goes wrong with the wrong contractor,
  then answers each risk directly.

  Built as a two-column ledger rather than three cards: the pairing IS the
  argument, and a card grid would lose it.
*/
export default function Stakes() {
  return (
    <section className="section-y bg-surface">
      <div className="container-site">
        <Reveal className="max-w-2xl">
          <Eyebrow variant="rule">{szovegek.kockazat.eyebrow}</Eyebrow>
          <Display
            className="mt-6"
            text={szovegek.kockazat.cim}
            size="xl"
          />
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line md:mt-20">
          {kockazatok.map((k, i) => (
            <Reveal key={k.cim} delay={i * 0.06}>
              <div className="grid gap-6 bg-paper p-7 md:grid-cols-2 md:gap-12 md:p-10">
                {/* the risk */}
                <div className="flex gap-5">
                  <span aria-hidden="true" className="tnum mt-1 font-mono text-[11px] text-slate">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-bold text-text">{k.cim}</h3>
                    <p className="mt-2 text-slate">{k.leiras}</p>
                  </div>
                </div>

                {/* the answer, marked by the one accent on the page */}
                <div className="flex gap-5 border-t border-line pt-6 md:border-l md:border-t-0 md:pl-12 md:pt-0">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2.5 w-2.5 shrink-0 bg-flare"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-bold text-text">
                      {igeretek[i]?.cim}
                    </h3>
                    <p className="mt-2 text-slate">{igeretek[i]?.leiras}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
