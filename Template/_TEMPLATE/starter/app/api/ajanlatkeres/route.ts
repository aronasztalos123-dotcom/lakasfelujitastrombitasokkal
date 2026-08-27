import { NextResponse } from "next/server";
import { z } from "zod";
import { kontakt } from "@/data/kontakt";

/*
  Quote-request endpoint.

  Delivery needs an email provider key before the site goes live. Set
  RESEND_API_KEY (and optionally AJANLAT_CIMZETT) and this route sends.

  Until then it returns 503 on purpose, so QuoteForm shows its "call us
  instead" fallback rather than pretending an enquiry was delivered.
  A silently dropped enquiry is a lost customer.
*/

const sema = z.object({
  nev: z.string().min(2),
  telefon: z.string().min(6),
  email: z.string().email().or(z.literal("")).optional(),
  telepules: z.string().min(2),
  munka: z.string().min(1),
  uzenet: z.string().min(10),
  hozzajarulas: z.literal(true),
});

export async function POST(req: Request) {
  let adatok: z.infer<typeof sema>;

  try {
    adatok = sema.parse(await req.json());
  } catch {
    return NextResponse.json(
      { hiba: "Hiányos vagy érvénytelen adatok." },
      { status: 400 },
    );
  }

  const kulcs = process.env.RESEND_API_KEY;
  const cimzett = process.env.AJANLAT_CIMZETT ?? kontakt.email;
  const felado = process.env.AJANLAT_FELADO ?? "onboarding@resend.dev";

  if (!kulcs) {
    console.error(
      "[ajanlatkeres] RESEND_API_KEY nincs beállítva — az árajánlatkérés nem lett elküldve.",
      { telepules: adatok.telepules, munka: adatok.munka },
    );
    return NextResponse.json(
      { hiba: "A levélküldés jelenleg nincs beállítva." },
      { status: 503 },
    );
  }

  const szoveg = [
    `Név: ${adatok.nev}`,
    `Telefon: ${adatok.telefon}`,
    `E-mail: ${adatok.email || "-"}`,
    `Település: ${adatok.telepules}`,
    `Munka: ${adatok.munka}`,
    "",
    adatok.uzenet,
  ].join("\n");

  const valasz = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${kulcs}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: felado,
      to: [cimzett],
      reply_to: adatok.email || undefined,
      subject: `Árajánlatkérés – ${adatok.nev} (${adatok.telepules})`,
      text: szoveg,
    }),
  });

  if (!valasz.ok) {
    console.error("[ajanlatkeres] a levélküldés meghiúsult", await valasz.text());
    return NextResponse.json({ hiba: "A levélküldés meghiúsult." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
