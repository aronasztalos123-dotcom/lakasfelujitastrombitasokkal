"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Calculator } from "lucide-react";
import { kontakt } from "@/data/kontakt";

/*
  C4 · sticky bottom bar, mobile only.

  Mobile is the primary device for this audience and the primary action is a
  phone call — this stays under the thumb at every scroll position. Hidden from
  md up, where the navbar already carries both actions.
*/
export default function StickyMobileCTA() {
  const pathname = usePathname();

  // On the contact page the form IS the action; a bar over it is just noise.
  if (pathname === "/kapcsolat") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-ink-line bg-ink md:hidden">
      <a
        href={kontakt.telefonHref}
        className="flex items-center justify-center gap-2 bg-flare py-4 text-sm font-bold text-ink"
      >
        <Phone size={16} strokeWidth={2.75} aria-hidden="true" />
        Hívjon most
      </a>
      <Link
        href="/arkalkulator"
        className="flex items-center justify-center gap-2 py-4 text-sm font-bold text-paper"
      >
        <Calculator size={16} strokeWidth={2.75} aria-hidden="true" />
        Árkalkulátor
      </Link>
    </div>
  );
}
