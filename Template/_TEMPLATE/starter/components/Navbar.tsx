"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { kontakt } from "@/data/kontakt";
import { menu } from "@/data/site";
import PillButton from "@/components/ui/PillButton";
import { EASE } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/*
  N2 · balanced product bar. Transparent over the hero photograph, then frosts
  into ink once you leave the fold — so the nav never fights the headline for
  attention in the first screen.
*/
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const reduce = useReducedMotion();
  const pathname = usePathname();

  // Only the homepage has a dark photographic fold to sit over.
  const overHero = pathname === "/";

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const transparent = overHero && !solid && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ease-out",
        transparent
          ? "border-b border-transparent bg-transparent"
          : "border-b border-ink-line bg-ink/85 backdrop-blur-xl",
      )}
    >
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={`${kontakt.ceg} – kezdőlap`}
          className="flex min-h-11 items-center gap-3"
        >
          {/* LOGÓ — VÁLTOZÓ.
              Replace with the client's own mark:
                <img src="/logo.svg" alt="" className="h-7 w-auto shrink-0" />
              Until then this is a neutral placeholder frame — deliberately not
              a letter in a coloured box, and deliberately not trade-specific,
              since the template is not tied to one trade. */}
          <span
            aria-hidden="true"
            className="grid h-8 w-8 shrink-0 place-items-center border border-dashed border-flare/70"
          >
            <span className="h-2 w-2 bg-flare" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[1.0625rem] font-extrabold tracking-tight text-paper">
              {kontakt.ceg}
            </span>
            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.3em] text-mist">
              {kontakt.szakma}
            </span>
          </span>
        </Link>

        <nav aria-label="Főnavigáció" className="hidden items-center gap-8 lg:flex">
          {menu.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className={cn(
                "relative py-1 text-sm font-semibold whitespace-nowrap transition-colors duration-200",
                pathname === m.href ? "text-paper" : "text-mist hover:text-paper",
              )}
            >
              {m.cimke}
              {pathname === m.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-0 -bottom-0.5 h-px bg-flare"
                  transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex min-h-11 items-center gap-3">
          <a
            href={kontakt.telefonHref}
            className="hidden items-center gap-2 text-sm font-bold whitespace-nowrap text-paper transition-colors duration-200 hover:text-flare sm:flex"
          >
            <Phone size={15} strokeWidth={2.5} aria-hidden="true" />
            <span className="tnum">{kontakt.telefon}</span>
          </a>
          <PillButton href="/kapcsolat" className="hidden lg:inline-flex">
            Árajánlat
          </PillButton>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
            aria-expanded={open}
            className="grid size-11 place-items-center text-paper lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobil menü"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduce ? 0.15 : 0.32, ease: EASE }}
            className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto border-t border-ink-line bg-ink px-5 py-8 lg:hidden"
          >
            {menu.map((m, i) => (
              <motion.div
                key={m.href}
                initial={reduce ? undefined : { opacity: 0, y: 14 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 + i * 0.05, ease: EASE }}
              >
                <Link
                  href={m.href}
                  className="flex items-baseline gap-4 border-b border-ink-line py-5 font-display text-2xl font-bold text-paper"
                >
                  <span className="tnum font-mono text-[11px] text-flare">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {m.cimke}
                </Link>
              </motion.div>
            ))}
            <div className="mt-8 flex flex-col gap-3">
              <PillButton href={kontakt.telefonHref} size="lg" icon={<Phone size={14} strokeWidth={2.75} />}>
                {kontakt.telefon}
              </PillButton>
              <PillButton href="/kapcsolat" size="lg" variant="ghostDark">
                Árajánlatot kérek
              </PillButton>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
