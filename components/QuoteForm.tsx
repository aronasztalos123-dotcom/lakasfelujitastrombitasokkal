"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { kontakt } from "@/data/kontakt";
import { szolgaltatasok } from "@/data/szolgaltatasok";

/* Keep in sync with app/api/ajanlatkeres/route.ts */
const sema = z.object({
  nev: z.string().min(2, "Adja meg a nevét."),
  telefon: z.string().min(6, "Adja meg a telefonszámát."),
  email: z.string().email("Érvénytelen e-mail cím.").or(z.literal("")).optional(),
  telepules: z.string().min(2, "Adja meg a település nevét."),
  munka: z.string().min(1, "Válasszon munkanemet."),
  uzenet: z.string().min(10, "Írjon néhány szót a munkáról."),
  hozzajarulas: z.literal(true, { message: "A hozzájárulás kötelező." }),
});

type Ertekek = z.infer<typeof sema>;

export default function QuoteForm() {
  const [allapot, setAllapot] = useState<"ures" | "kuldes" | "kesz" | "hiba">("ures");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Ertekek>({ resolver: zodResolver(sema) });

  async function onSubmit(ertekek: Ertekek) {
    setAllapot("kuldes");
    try {
      const valasz = await fetch("/api/ajanlatkeres", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ertekek),
      });
      setAllapot(valasz.ok ? "kesz" : "hiba");
    } catch {
      setAllapot("hiba");
    }
  }

  if (allapot === "kesz") {
    return (
      <div className="rounded-card border border-line bg-surface p-8">
        <h3 className="font-display text-2xl font-bold">Köszönjük!</h3>
        <p className="mt-3 text-slate">
          Megkaptuk az árajánlatkérést, és 24 órán belül keressük Önt.
        </p>
      </div>
    );
  }

  const mezo =
    "w-full rounded-input border border-line bg-paper px-4 py-3 text-base outline-none transition-colors focus:border-ink";
  const cimke = "block text-sm font-semibold";
  const hibaOsztaly = "mt-1 text-sm text-flare-deep";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={cimke} htmlFor="nev">Név *</label>
          <input id="nev" className={`${mezo} mt-2`} {...register("nev")} />
          {errors.nev && <p className={hibaOsztaly}>{errors.nev.message}</p>}
        </div>
        <div>
          <label className={cimke} htmlFor="telefon">Telefon *</label>
          <input id="telefon" type="tel" className={`${mezo} mt-2`} {...register("telefon")} />
          {errors.telefon && <p className={hibaOsztaly}>{errors.telefon.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={cimke} htmlFor="email">E-mail</label>
          <input id="email" type="email" className={`${mezo} mt-2`} {...register("email")} />
          {errors.email && <p className={hibaOsztaly}>{errors.email.message}</p>}
        </div>
        <div>
          <label className={cimke} htmlFor="telepules">Település *</label>
          <input id="telepules" className={`${mezo} mt-2`} {...register("telepules")} />
          {errors.telepules && <p className={hibaOsztaly}>{errors.telepules.message}</p>}
        </div>
      </div>

      <div>
        <label className={cimke} htmlFor="munka">Milyen munkáról van szó? *</label>
        <select id="munka" className={`${mezo} mt-2`} defaultValue="" {...register("munka")}>
          <option value="" disabled>Válasszon…</option>
          {szolgaltatasok.map((s) => (
            <option key={s.slug} value={s.cim}>{s.cim}</option>
          ))}
          <option value="Egyéb">Egyéb</option>
        </select>
        {errors.munka && <p className={hibaOsztaly}>{errors.munka.message}</p>}
      </div>

      <div>
        <label className={cimke} htmlFor="uzenet">Üzenet *</label>
        <textarea id="uzenet" rows={5} className={`${mezo} mt-2`} {...register("uzenet")} />
        {errors.uzenet && <p className={hibaOsztaly}>{errors.uzenet.message}</p>}
      </div>

      <label className="-my-2 flex min-h-11 cursor-pointer items-start gap-3 py-2 text-sm text-slate">
        <input
          type="checkbox"
          className="mt-1 size-4 accent-flare-deep"
          {...register("hozzajarulas")}
        />
        <span>
          Hozzájárulok, hogy adataimat az árajánlat elkészítéséhez felhasználják. *
        </span>
      </label>
      {errors.hozzajarulas && <p className={hibaOsztaly}>{errors.hozzajarulas.message}</p>}

      <button
        type="submit"
        disabled={allapot === "kuldes"}
        className="w-full rounded-pill bg-flare px-6 py-4 font-display font-bold text-ink transition-colors hover:bg-flare-bright disabled:opacity-60 sm:w-auto"
      >
        {allapot === "kuldes" ? "Küldés…" : "Árajánlatot kérek"}
      </button>

      {/* A silently dropped enquiry is a lost customer. If the endpoint is not
          configured yet, say so and give them the phone number. */}
      {allapot === "hiba" && (
        <p className="text-sm text-slate">
          Az üzenet küldése most nem sikerült. Kérjük, hívjon minket:{" "}
          <a href={kontakt.telefonHref} className="font-bold text-flare-deep">
            {kontakt.telefon}
          </a>
        </p>
      )}
    </form>
  );
}
