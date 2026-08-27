import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import CtaClose from "@/components/sections/CtaClose";
import { szovegek } from "@/data/szovegek";

export const metadata: Metadata = {
  title: "Referenciák",
  description: szovegek.oldalak.galeria.lede,
};

export default function Galeria() {
  return (
    <>
      <PageHero
        eyebrow={szovegek.oldalak.galeria.eyebrow}
        cim={szovegek.oldalak.galeria.cim}
        lead={szovegek.oldalak.galeria.lede}
      />
      <section className="section-y">
        <div className="container-site">
          <GalleryGrid szuro />
        </div>
      </section>
      <CtaClose />
    </>
  );
}
