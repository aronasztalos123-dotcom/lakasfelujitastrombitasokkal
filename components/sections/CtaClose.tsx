import { Phone } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Display from "@/components/ui/Display";
import PillButton from "@/components/ui/PillButton";
import { kontakt } from "@/data/kontakt";
import { szovegek } from "@/data/szovegek";

/*
  C2 · statement + action. One closing line, one primary path, one fallback.
  Not a sitemap — the footer does that job immediately below.
*/
export default function CtaClose() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_120%,rgba(63,196,210,0.20),transparent_58%)]"
      />

      <div className="container-site relative section-y">
        <Reveal className="max-w-3xl">
          <Display className="text-paper" text={szovegek.zaras.cim} size="xl" />
          <p className="mt-6 max-w-lg text-mist">{szovegek.zaras.lede}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PillButton href="/kapcsolat" size="lg">
              {szovegek.zaras.ctaElsodleges}
            </PillButton>
            <PillButton
              href={kontakt.telefonHref}
              size="lg"
              variant="ghostDark"
              icon={<Phone size={14} strokeWidth={2.75} />}
              className="tnum"
            >
              {kontakt.telefon}
            </PillButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
