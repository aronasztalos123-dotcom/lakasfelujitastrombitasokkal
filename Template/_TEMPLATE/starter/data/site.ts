/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 2/5.  Domain, SEO, navigation.
  ════════════════════════════════════════════════════════════════════════════
*/

export const site = {
  /** Drives metadataBase, sitemap.xml and robots.txt. Set it early. */
  domain: "https://example.hu",
  /** Short name — used in the per-page title template. */
  nev: "[Cégnév]",
  /** Title tag. Names the trade AND the place. Under ~60 characters. */
  cim: "[Szakma] [Megye] megyében | [Cégnév]",
  /** Meta description. Under ~155 characters, ends on a call to action. */
  leiras:
    "[Mit csinálnak, hol, mióta. Egy mondat. Aztán a két legerősebb ígéret: ingyenes felmérés, árajánlat X órán belül. Kérjen ajánlatot!]",
  kulcsszavak: [
    "[szakma] [megye]",
    "[szolgáltatás] [település]",
    "[fő kulcsszó]",
  ],
  /*
    schema.org type. Narrow it wherever it applies — a specific type is worth
    more than the generic one:
      RoofingContractor · Painter · Electrician · Plumber · HVACBusiness
      Locksmith · GeneralContractor · HousePainter
    Fallback: HomeAndConstructionBusiness
  */
  schemaType: "HomeAndConstructionBusiness",
} as const;

/* Keep to 4–5 entries. More than that and nothing gets clicked. */
export const menu = [
  { cimke: "Szolgáltatások", href: "/szolgaltatasok" },
  { cimke: "Referenciák", href: "/galeria" },
  { cimke: "Árkalkulátor", href: "/arkalkulator" },
  { cimke: "Kapcsolat", href: "/kapcsolat" },
] as const;
