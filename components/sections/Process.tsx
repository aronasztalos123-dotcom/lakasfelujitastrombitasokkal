"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Display from "@/components/ui/Display";
import { folyamat } from "@/data/szolgaltatasok";
import { szovegek } from "@/data/szovegek";

/*
  F4 · numbered step sequence, on ink.

  The one scroll-linked element on the page: a rule that draws itself down the
  left edge as you pass each stage. It carries information — how far through
  the job you are — rather than decorating, which is the test motion has to
  pass here.
*/
export default function Process() {
  const reduce = useReducedMotion();
  const list = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 75%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section className="section-y bg-ink text-paper">
      {/* Kétoszlopos nagy képernyőn: egyoszlopos elrendezésben a szakasz jobb
          fele üresen maradt, ami hibának látszott, nem levegőnek. A címsor
          megtapad, a lépések mellette futnak — a rajzolódó vonal így is végig
          követhető. */}
      <div className="container-site lg:grid lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
        <Reveal className="max-w-2xl lg:sticky lg:top-32 lg:self-start">
          <Eyebrow tone="onDark" variant="rule">{szovegek.folyamat.eyebrow}</Eyebrow>
          <Display
            className="mt-6 text-paper"
            text={szovegek.folyamat.cim}
            size="xl"
          />
        </Reveal>

        <ol ref={list} className="relative mt-14 md:mt-20 lg:mt-2">
          {/* the track and the drawn progress rule */}
          <span
            aria-hidden="true"
            className="absolute left-[7px] top-2 bottom-2 w-px bg-ink-line md:left-[11px]"
          />
          {!reduce && (
            <motion.span
              aria-hidden="true"
              style={{ scaleY: progress }}
              className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-flare md:left-[11px]"
            />
          )}

          {folyamat.map((l, i) => (
            <li key={l.cim} className="relative pl-10 pb-12 last:pb-0 md:pl-16">
              <Reveal delay={i * 0.05}>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 grid size-4 place-items-center rounded-full border border-ink-line bg-ink md:size-6"
                >
                  <span className="size-1.5 rounded-full bg-flare md:size-2" />
                </span>

                <p className="tnum font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
                  {l.ido}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-paper md:text-2xl">
                  {l.cim}
                </h3>
                <p className="mt-2 max-w-xl text-mist">{l.leiras}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
