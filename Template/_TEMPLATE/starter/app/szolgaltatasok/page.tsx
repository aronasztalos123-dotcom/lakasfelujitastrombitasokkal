import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import CtaClose from "@/components/sections/CtaClose";
import Faq from "@/components/sections/Faq";
import { szovegek } from "@/data/szovegek";

export const metadata: Metadata = {
  title: "Szolgáltatások",
  description: szovegek.oldalak.szolgaltatasok.lede,
};

export default function Szolgaltatasok() {
  return (
    <>
      <PageHero
        eyebrow={szovegek.oldalak.szolgaltatasok.eyebrow}
        cim={szovegek.oldalak.szolgaltatasok.cim}
        lead={szovegek.oldalak.szolgaltatasok.lede}
      />
      <Services />
      <Process />
      <Faq />
      <CtaClose />
    </>
  );
}
