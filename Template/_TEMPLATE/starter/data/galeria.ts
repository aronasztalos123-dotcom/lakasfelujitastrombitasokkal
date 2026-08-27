/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 4/5.  Photography.
  ════════════════════════════════════════════════════════════════════════════

  THEIR PHOTOS OR NO PHOTOS. Never stock.

  A trade company's own work photos — even badly lit phone snaps — beat
  professional stock every time, because the visitor is judging the WORK, not
  the photography. Stock reads instantly as "this company has nothing to show".
  For a demo it matters twice: seeing their own jobs in the mockup is the moment
  the prospect recognises their business.

  Sources, in order: their website → Facebook → Google Business profile.

  HOW THIS BEHAVES WITH NO PHOTOS
  Every entry below has `src: undefined`, so each slot renders as a labelled
  placeholder block. The layout stays readable, and the labels double as the
  shot list you ask the client for. Drop files into /public/munkak/ and point
  `src` at them as they arrive.

  Five entries must carry `kiemelt: true` — the hero contact sheet takes those.
*/

/* Rename these to the client's real work categories. */
export type Kategoria = "kat-1" | "kat-2" | "kat-3" | "elotte-utana";

export const kategoriaCimkek: Record<Kategoria, string> = {
  "kat-1": "[Kategória 1]",
  "kat-2": "[Kategória 2]",
  "kat-3": "[Kategória 3]",
  "elotte-utana": "[Előtte — utána]",
};

export interface GaleriaElem {
  id: string;
  /** Lightbox caption. Say what the job was and where. */
  cimke: string;
  kategoria: Kategoria;
  /** e.g. "/munkak/munka-01.jpg". Undefined → labelled placeholder. */
  src?: string;
  alt?: string;
  /** The five strongest shots — these fill the hero contact sheet. */
  kiemelt?: boolean;
}

export const galeriaElemek: GaleriaElem[] = [
  { id: "munka-1", cimke: "[Munka 1 — mi és hol]", kategoria: "kat-1", src: undefined, alt: "[Leíró alt szöveg]", kiemelt: true },
  { id: "munka-2", cimke: "[Munka 2]", kategoria: "kat-1", src: undefined, alt: "[Leíró alt szöveg]", kiemelt: true },
  { id: "munka-3", cimke: "[Munka 3]", kategoria: "kat-2", src: undefined, alt: "[Leíró alt szöveg]", kiemelt: true },
  { id: "munka-4", cimke: "[Munka 4]", kategoria: "kat-2", src: undefined, alt: "[Leíró alt szöveg]", kiemelt: true },
  { id: "munka-5", cimke: "[Munka 5]", kategoria: "kat-3", src: undefined, alt: "[Leíró alt szöveg]", kiemelt: true },
  { id: "munka-6", cimke: "[Munka 6]", kategoria: "kat-3", src: undefined, alt: "[Leíró alt szöveg]" },
  /* Before/after pairs are the most persuasive thing in the gallery.
     If the client has them, give them their own category and lead with them. */
  { id: "munka-7", cimke: "[Előtte — utána]", kategoria: "elotte-utana", src: undefined, alt: "[Leíró alt szöveg]" },
  { id: "munka-8", cimke: "[Munka 8]", kategoria: "elotte-utana", src: undefined, alt: "[Leíró alt szöveg]" },
];

/** The hero contact sheet takes these. Five is the right number. */
export const kiemeltMunkak = galeriaElemek.filter((e) => e.kiemelt).slice(0, 5);
