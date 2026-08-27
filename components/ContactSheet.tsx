"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { kiemeltMunkak } from "@/data/galeria";
import { EASE } from "@/components/ui/Reveal";

/*
  THE INTENTIONAL RULE-BREAK.

  The proof does not wait for the bottom of the page. Five real jobs sit in the
  first screen, in a strip that deliberately runs off the right viewport edge —
  the only element on the site allowed to break the container. The overflow is
  the point: it says there is more work than fits, and it invites the drag.

  Numbered like a contact sheet, because that is what it is: the negatives,
  before anyone chose which one to print.

  Entries with no `src` render as marked slots and are not clickable — the
  layout holds while the photos are still being collected.
*/
export default function ContactSheet() {
  const [nyitott, setNyitott] = useState<number | null>(null);
  const reduce = useReducedMotion();

  /* Only shots that actually have a file can open in the lightbox. */
  const nezhetok = kiemeltMunkak.filter((m) => m.src);

  const lep = useCallback(
    (n: number) =>
      setNyitott((i) =>
        i === null ? null : (i + n + nezhetok.length) % nezhetok.length,
      ),
    [nezhetok.length],
  );

  useEffect(() => {
    if (nyitott === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNyitott(null);
      if (e.key === "ArrowLeft") lep(-1);
      if (e.key === "ArrowRight") lep(1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [nyitott, lep]);

  if (!kiemeltMunkak.length) return null;

  const tile =
    "relative aspect-[4/3] w-[46vw] shrink-0 snap-start overflow-hidden border border-ink-line bg-ink-raised sm:w-[30vw] lg:w-[15.5rem]";

  return (
    <>
      <div className="no-scrollbar -mr-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 md:-mr-10">
        {kiemeltMunkak.map((m, i) => {
          const sorszam = String(i + 1).padStart(2, "0");
          const enter = {
            initial: reduce ? { opacity: 0 } : { opacity: 0, y: 20 },
            animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.85 + i * 0.07, ease: EASE },
          };

          if (!m.src) {
            return (
              <motion.div key={m.id} {...enter} className={tile}>
                <div className="grid size-full place-items-center border border-dashed border-ink-line p-3 text-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
                    {m.cimke}
                  </span>
                </div>
                <span className="absolute left-3 top-3 tnum font-mono text-[10px] tracking-[0.18em] text-mist">
                  {sorszam}
                </span>
              </motion.div>
            );
          }

          const index = nezhetok.findIndex((n) => n.id === m.id);
          return (
            <motion.button
              key={m.id}
              type="button"
              onClick={() => setNyitott(index)}
              {...enter}
              className={`group ${tile}`}
              aria-label={`${m.cimke} – nagyítás`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m.thumb ?? m.src}
                alt={m.alt ?? m.cimke}
                loading={i < 2 ? "eager" : "lazy"}
                decoding="async"
                className="graded size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />

              <span className="absolute left-3 top-3 tnum font-mono text-[10px] tracking-[0.18em] text-mist">
                {sorszam}
              </span>

              <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-left">
                <span className="text-[0.8125rem] font-semibold leading-tight text-paper">
                  {m.cimke}
                </span>
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-flare text-ink transition-transform duration-300 ease-out group-hover:rotate-90">
                  <Plus size={13} strokeWidth={3} />
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {nyitott !== null && nezhetok[nyitott] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Referencia fotó"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setNyitott(null)}
            className="fixed inset-0 z-100 flex items-center justify-center bg-ink/96 p-5 backdrop-blur-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img
              key={nezhetok[nyitott].id}
              src={nezhetok[nyitott].src}
              alt={nezhetok[nyitott].alt ?? nezhetok[nyitott].cimke}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="max-h-[82vh] max-w-[92vw] object-contain"
            />
            <button
              onClick={(e) => { e.stopPropagation(); setNyitott(null); }}
              aria-label="Bezárás"
              className="absolute right-5 top-5 grid size-12 place-items-center rounded-full border border-white/20 bg-white/10 text-paper transition-colors duration-200 hover:bg-white/20"
            >
              <X size={20} />
            </button>
            {nezhetok.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); lep(-1); }}
                  aria-label="Előző"
                  className="absolute left-4 grid size-12 place-items-center rounded-full border border-white/20 bg-white/10 text-paper transition-colors duration-200 hover:bg-white/20"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); lep(1); }}
                  aria-label="Következő"
                  className="absolute right-4 grid size-12 place-items-center rounded-full border border-white/20 bg-white/10 text-paper transition-colors duration-200 hover:bg-white/20"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
              {nezhetok[nyitott].cimke} · {nyitott + 1} / {nezhetok.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
