import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import { kontakt } from "@/data/kontakt";
import { szovegek } from "@/data/szovegek";

export const metadata: Metadata = {
  title: "Kapcsolat",
  description: szovegek.oldalak.kapcsolat.lede,
};

export default function Kapcsolat() {
  /* Két név, két szám — a cég a saját oldalán is így hirdeti magát, és egy
     kétfős vállalkozásnál ez erősebb bizalmi jel, mint bármilyen cégadat. */
  const sorok = [
    ...kontakt.emberek.map((e) => ({
      Ikon: Phone, cimke: e.nev, ertek: e.telefon, href: e.href,
    })),
    { Ikon: Mail,   cimke: "E-mail",   ertek: kontakt.email, href: kontakt.emailHref },
    { Ikon: Clock,  cimke: "Mikor hívható", ertek: kontakt.nyitvatartas },
    { Ikon: MapPin, cimke: "Munkaterület", ertek: kontakt.cim },
  ];

  return (
    <>
      <PageHero
        eyebrow={szovegek.oldalak.kapcsolat.eyebrow}
        cim={szovegek.oldalak.kapcsolat.cim}
        lead={szovegek.oldalak.kapcsolat.lede}
      />

      <section className="section-y">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_380px] lg:items-start">
          <div id="ajanlatkeres" className="scroll-mt-28">
            <h2 className="font-display text-2xl font-bold">Árajánlatkérés</h2>
            <p className="mt-2 text-slate">
              A csillaggal jelölt mezők kitöltése kötelező.
            </p>
            <div className="mt-8">
              <QuoteForm />
            </div>
          </div>

          <aside className="rounded-card border border-line bg-surface p-7">
            <ul className="space-y-5">
              {sorok.map(({ Ikon, cimke, ertek, href }) => (
                <li key={cimke} className="flex gap-4">
                  <Ikon size={18} className="mt-1 shrink-0 text-flare" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
                      {cimke}
                    </span>
                    {href ? (
                      <a href={href} className="-my-2 inline-flex min-h-11 items-center break-all py-2 font-semibold hover:text-flare-deep">
                        {ertek}
                      </a>
                    ) : (
                      <span className="font-semibold">{ertek}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* A cég sehol nem közöl adószámot, cégjegyzékszámot vagy
                székhelyet, ezért itt sem áll egy sem.
                // TODO(ügyfél): cégforma, adószám, székhely — ha megvan,
                //               ide, a Footerbe és az Adatvédelembe. */}
            <div className="mt-7 border-t border-line pt-5 font-mono text-[11px] leading-relaxed text-slate">
              <p className="font-semibold text-ink">{kontakt.ceg}</p>
              <p className="mt-1">{kontakt.szakma}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
