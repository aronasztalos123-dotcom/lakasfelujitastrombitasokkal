/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 2/5.  Domain, SEO, navigation.
  ════════════════════════════════════════════════════════════════════════════
*/

export const site = {
  /** Drives metadataBase, sitemap.xml and robots.txt. Set it early. */
  // TODO(ügyfél): saját domain. A jelenlegi oldal Webnode-alaldomainen fut:
  // lakasfelujitas-trombitasokkal3.webnode.hu
  domain: "https://lakasfelujitastrombitasokkal.hu",
  /** Short name — used in the per-page title template. */
  nev: "Lakásfelújítás Trombitásokkal",
  /** Title tag. Names the trade AND the place. Under ~60 characters. */
  cim: "Lakásfelújítás Budapesten | Trombitásokkal",
  /** Meta description. Under ~155 characters, ends on a call to action. */
  leiras:
    "Teljes körű és részleges lakásfelújítás Budapesten és környékén: burkolás, festés, konyha- és fürdőszoba-felújítás. Ingyenes felmérés, tételes ajánlat.",
  kulcsszavak: [
    "lakásfelújítás Budapest",
    "fürdőszoba felújítás Budapest",
    "konyha átalakítás Budapest",
    "burkolás Budapest",
    "teljes körű lakásfelújítás",
  ],
  /*
    schema.org type. A lakásfelújítás a GeneralContractor alá esik: több
    munkanemet visznek egy kivitelezésben, nem egyetlen szakmát.
  */
  schemaType: "GeneralContractor",
} as const;

/* Keep to 4–5 entries. More than that and nothing gets clicked. */
export const menu = [
  { cimke: "Szolgáltatások", href: "/szolgaltatasok" },
  { cimke: "Munkáink", href: "/galeria" },
  { cimke: "Árkalkulátor", href: "/arkalkulator" },
  { cimke: "Kapcsolat", href: "/kapcsolat" },
] as const;
