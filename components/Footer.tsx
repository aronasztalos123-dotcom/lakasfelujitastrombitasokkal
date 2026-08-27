import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { kontakt } from "@/data/kontakt";
import { menu } from "@/data/site";
import { szovegek } from "@/data/szovegek";

/*
  Ft1 · masthead. Not the reflexive four-column Product/Company/Resources/Legal
  grid — this is a one-person trade business, and its footer should look like a
  business card, not a SaaS sitemap.

  The oversized hollow wordmark is the ground layer: it bleeds off both edges
  and is the second place the page deliberately breaks its own container.
*/
export default function Footer() {
  const ev = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-mist">
      <div className="container-site relative pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-extrabold tracking-tight text-paper">
              {kontakt.ceg}
            </p>
            <ul className="mt-8 space-y-3.5 text-[0.9375rem]">
              {kontakt.emberek.map((e) => (
                <li key={e.nev} className="flex gap-3">
                  <Phone size={16} className="mt-1 shrink-0 text-flare" aria-hidden="true" />
                  <a href={e.href} className="-my-2 inline-flex min-h-11 items-center py-2 transition-colors duration-200 hover:text-paper md:min-h-0 md:py-0">
                    <span className="tnum">{e.telefon}</span>
                    <span className="ml-2 text-mist">· {e.nev.split(" ").slice(1).join(" ")}</span>
                  </a>
                </li>
              ))}
              <li className="flex gap-3">
                <Mail size={16} className="mt-1 shrink-0 text-flare" aria-hidden="true" />
                <a href={kontakt.emailHref} className="-my-2 inline-flex min-h-11 items-center py-2 transition-colors duration-200 hover:text-paper md:min-h-0 md:py-0">
                  {kontakt.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin size={16} className="mt-1 shrink-0 text-flare" aria-hidden="true" />
                <span>{kontakt.cim}</span>
              </li>
            </ul>
          </div>

          <nav aria-label="Lábléc navigáció">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-paper">
              {szovegek.footer.oldalakCim}
            </h2>
            <ul className="mt-5 space-y-3 text-[0.9375rem]">
              {menu.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} className="-my-1.5 inline-flex min-h-11 items-center py-1.5 transition-colors duration-200 hover:text-paper md:min-h-0 md:py-0">
                    {m.cimke}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/adatvedelem" className="-my-1.5 inline-flex min-h-11 items-center py-1.5 transition-colors duration-200 hover:text-paper md:min-h-0 md:py-0">
                  Adatvédelem
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-paper">
              {szovegek.footer.teruletCim}
            </h2>
            <p className="mt-5 text-[0.9375rem]">
              {kontakt.megyek.join(" · ")}
            </p>
            <p className="mt-2 text-[0.9375rem]">{kontakt.nyitvatartas}</p>

            {/* Cégadatot a vállalkozás sehol nem közöl, kitalálni pedig nem
                lehet. A telefonszámok a bal oszlopban állnak — egy kétfős
                cégnél amúgy is az a valódi bizalmi jel.
                // TODO(ügyfél): adószám, cégjegyzékszám, székhely */}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-ink-line pt-6 font-mono text-[10px] uppercase tracking-[0.16em]">
          <span>© {ev} {kontakt.ceg}</span>
          <span>{szovegek.footer.kredit}</span>
        </div>
      </div>

      {/* Ground layer — deliberately clipped by both edges. */}
      <p
        aria-hidden="true"
        className="hollow pointer-events-none select-none whitespace-nowrap text-center font-display text-[22vw] font-extrabold leading-[0.78] tracking-[-0.05em]"
      >
        {szovegek.footer.hattersor}
      </p>
    </footer>
  );
}
