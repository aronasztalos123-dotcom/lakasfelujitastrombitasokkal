import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { kontakt } from "@/data/kontakt";

export const metadata: Metadata = {
  title: "Adatvédelmi tájékoztató",
  robots: { index: false, follow: true },
};

/*
  Required once the quote form is live — it collects personal data, so GDPR
  applies. Keep it short and true. TODO: have the client confirm the retention
  period and any processors (email provider, analytics) before launch.
*/
export default function Adatvedelem() {
  return (
    <>
      <PageHero eyebrow="Jogi" cim="Adatvédelmi tájékoztató" />
      <section className="section-y">
        <div className="container-site max-w-3xl space-y-6 text-slate">
          <p>
            {/* // TODO(ügyfél): cégforma, székhely és adószám — a GDPR
                tájékoztatóban ezek kötelezők, és nem találhatók ki. */}
            <strong className="text-ink">Adatkezelő:</strong> {kontakt.ceg} —{" "}
            {kontakt.emberek.map((e) => e.nev).join(" és ")}. Munkaterület:{" "}
            {kontakt.cim}. Elérhetőség: {kontakt.email}.
          </p>
          <h2 className="pt-4 font-display text-xl font-bold text-ink">
            Milyen adatokat kezelünk?
          </h2>
          <p>
            Az árajánlatkérő űrlapon megadott név, telefonszám, e-mail cím,
            település és az üzenet szövege. Ezeket kizárólag az árajánlat
            elkészítéséhez és a kapcsolatfelvételhez használjuk.
          </p>
          <h2 className="pt-4 font-display text-xl font-bold text-ink">
            Meddig őrizzük?
          </h2>
          <p>TODO — egyeztetni az ügyféllel. Jellemzően a megkeresést követő 1 év.</p>
          <h2 className="pt-4 font-display text-xl font-bold text-ink">Jogai</h2>
          <p>
            Kérheti adatai törlését, helyesbítését vagy a kezelés korlátozását a{" "}
            <a href={kontakt.emailHref} className="font-semibold text-flare-deep">
              {kontakt.email}
            </a>{" "}
            címen.
          </p>
        </div>
      </section>
    </>
  );
}
