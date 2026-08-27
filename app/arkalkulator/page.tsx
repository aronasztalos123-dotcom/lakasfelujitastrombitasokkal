import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Kalkulator from "@/components/kalkulator/Kalkulator";
import { szovegek } from "@/data/szovegek";

export const metadata: Metadata = {
  title: "Árkalkulátor",
  description: szovegek.oldalak.arkalkulator.lede,
};

/*
  The strongest conversion feature on these sites and the one competitors never
  have. The visitor's real question is "am I in the right ballpark?" — this
  answers it without them having to phone anyone and feel sold to.
*/
export default function Arkalkulator() {
  return (
    <>
      <PageHero
        eyebrow={szovegek.oldalak.arkalkulator.eyebrow}
        cim={szovegek.oldalak.arkalkulator.cim}
        lead={szovegek.oldalak.arkalkulator.lede}
      />
      <section className="section-y">
        <div className="container-site">
          <Kalkulator />
        </div>
      </section>
    </>
  );
}
