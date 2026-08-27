import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Display from "@/components/ui/Display";
import Figure from "@/components/ui/Figure";
import { galeriaElemek, kategoriaCimkek } from "@/data/galeria";
import { szovegek } from "@/data/szovegek";

/*
  Gallery Grid is the page's spine: for a trade company the work IS the pitch.

  Irregular spans rather than a uniform grid — the first tile takes two columns
  so the block reads as a wall of work rather than a product listing.
*/
export default function GalleryPreview() {
  const elemek = galeriaElemek.slice(0, 6);

  return (
    <section className="section-y-lg bg-surface">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-xl">
            <Eyebrow>{szovegek.galeria.eyebrow}</Eyebrow>
            <Display className="mt-6" text={szovegek.galeria.cim} size="xl" />
          </Reveal>

          <Reveal delay={0.08}>
            <Link
              href="/galeria"
              className="group -my-3 inline-flex min-h-11 items-center gap-2 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-flare-deep"
            >
              {szovegek.galeria.linkCimke}
              <ArrowUpRight
                size={14}
                strokeWidth={2.5}
                className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-4">
          {elemek.map((e, i) => (
            <Reveal
              key={e.id}
              delay={Math.min(i, 4) * 0.05}
              className={i === 0 ? "col-span-2 row-span-2" : undefined}
            >
              <figure className="group relative h-full">
                <Figure
                  src={e.src}
                  alt={e.alt ?? e.cimke}
                  ratio={i === 0 ? "1/1" : "4/3"}
                  className="h-full border border-line"
                  imgClassName="group-hover:scale-[1.04]"
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/90 to-transparent p-4">
                  <span className="text-[0.8125rem] font-semibold leading-tight text-paper">
                    {e.cimke}
                  </span>
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-mist">
                    {kategoriaCimkek[e.kategoria]}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
