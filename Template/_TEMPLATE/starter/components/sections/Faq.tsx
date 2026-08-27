"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Display from "@/components/ui/Display";
import { gyik } from "@/data/szolgaltatasok";
import { szovegek } from "@/data/szovegek";
import { EASE } from "@/components/ui/Reveal";

/*
  The objection-handling beat. One open at a time — a page of simultaneously
  open accordions is just a wall of text with extra clicks.

  Height is animated on a wrapper via `height: auto` (Framer measures it), so
  nothing animates a layout property on the content itself.
*/
export default function Faq() {
  const [nyitott, setNyitott] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="gyik" className="section-y scroll-mt-24 bg-surface">
      <div className="container-site">
        <Reveal className="max-w-2xl">
          <Eyebrow variant="rule">{szovegek.gyik.eyebrow}</Eyebrow>
          <Display className="mt-6" text={szovegek.gyik.cim} size="xl" />
        </Reveal>

        <div className="mt-12 max-w-3xl md:mt-16">
          {gyik.map((q, i) => {
            const open = nyitott === i;
            return (
              <Reveal key={q.kerdes} delay={Math.min(i, 5) * 0.04}>
                <div className="border-t border-line last:border-b">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setNyitott(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={`gyik-${i}`}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-display text-lg font-bold md:text-xl">
                        {q.kerdes}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`grid size-8 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color] duration-300 ease-out ${
                          open
                            ? "rotate-45 border-flare bg-flare text-ink"
                            : "border-line text-text"
                        }`}
                      >
                        <Plus size={15} strokeWidth={2.75} />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`gyik-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0.12 : 0.36, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-7 pr-10 text-slate">{q.valasz}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
