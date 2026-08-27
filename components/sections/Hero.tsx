"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Phone } from "lucide-react";
import { kontakt, bizalom } from "@/data/kontakt";
import { galeriaElemek } from "@/data/galeria";
import { szovegek } from "@/data/szovegek";
import PillButton from "@/components/ui/PillButton";
import CountUp from "@/components/ui/CountUp";
import ContactSheet from "@/components/ContactSheet";
import { EASE } from "@/components/ui/Reveal";

/*
  H3 · photographic fold, left-bias.

  Four coherent beats, no more: location rule → headline → lede+actions → the
  proof strip. Nothing else animates independently.

  No copy lives here — everything comes from data/szovegek.ts and
  data/kontakt.ts.
*/

/* Split on spaces first so punctuation stays welded to its word, then resolve
   the weight of each run inside a word. */
function splitWords(headline: string) {
  let bold = false;
  return headline.split(" ").map((token) =>
    token.split("*").flatMap((run, i) => {
      if (i > 0) bold = !bold;
      return run ? [{ text: run, bold }] : [];
    }),
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const words = splitWords(szovegek.hero.cim);
  const foto = szovegek.hero.foto;

  /* The scene drifts slower than the copy as the fold scrolls away. */
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  });
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const copyFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 20 },
    animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0.2 : 0.7, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <section
      ref={section}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink pb-12 pt-28 text-paper md:pt-32"
    >
      {/* ── The scene: one photograph, easing out of a slow push-in ───────── */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: sceneY }}
        className="absolute inset-0 -z-20"
      >
        <motion.div
          initial={reduce || !foto ? undefined : { scale: 1.12 }}
          animate={reduce || !foto ? undefined : { scale: 1 }}
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {foto ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={foto}
              alt=""
              className="size-full object-cover object-[center_46%] brightness-[1.06] contrast-[1.1] saturate-[0.95]"
            />
          ) : (
            /* No photo yet — a marked slot, never stock, never a bare grey box. */
            <div className="grid size-full place-items-center bg-ink-raised">
              <span className="border border-dashed border-ink-line px-6 py-4 font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
                Hero fotó — /public/munkak/
              </span>
            </div>
          )}
        </motion.div>

        {/* Sink the left half where the copy sits; keep the right half reading
            as a photograph — it is the first thing the page has to prove. */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/62 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_74%_30%,rgba(63,196,210,0.10),transparent_60%)]" />
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: copyFade }}
        className="container-site relative grid w-full grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14"
      >
        <div className="min-w-0">
          {/* beat 1 — the rule draws itself out of the town name */}
          <motion.p
            {...rise(0)}
            className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-flare"
          >
            {kontakt.varos}
            <motion.span
              aria-hidden="true"
              initial={reduce ? undefined : { scaleX: 0 }}
              animate={reduce ? undefined : { scaleX: 1 }}
              transition={{ duration: 1, delay: 0.35, ease: EASE }}
              className="h-px w-14 origin-left bg-flare/60"
            />
            <span className="text-mist">
              {kontakt.emberek.map((e) => e.nev.split(" ").slice(1).join(" ")).join(" & ")}
            </span>
          </motion.p>

          {/* beat 2 — the headline, word by word */}
          <h1 className="display mt-6 max-w-[15ch] text-[2.75rem] sm:text-[4rem] lg:text-[5.25rem]">
            {words.map((runs, i) => (
              <motion.span
                key={i}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{
                  duration: reduce ? 0.2 : 0.75,
                  delay: reduce ? 0 : 0.12 + i * 0.07,
                  ease: EASE,
                }}
                className="inline-block whitespace-pre"
              >
                {runs.map((r, j) =>
                  r.bold ? <strong key={j}>{r.text}</strong> : <span key={j}>{r.text}</span>,
                )}{" "}
              </motion.span>
            ))}
          </h1>

          {/* beat 3 — lede and actions */}
          <motion.p {...rise(0.48)} className="mt-7 max-w-md text-[1.0625rem] leading-relaxed text-mist">
            {szovegek.hero.lede}
          </motion.p>

          <motion.div {...rise(0.58)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PillButton href="/arkalkulator" size="lg">
              {szovegek.hero.ctaElsodleges}
            </PillButton>
            <PillButton
              href={kontakt.telefonHref}
              size="lg"
              variant="ghostDark"
              icon={<Phone size={14} strokeWidth={2.75} />}
              className="tnum"
            >
              {kontakt.telefon}
            </PillButton>
          </motion.div>
        </div>

        {/* One frosted plate — the only chip in the composition, annotating the
            scene rather than forming a second hero group. */}
        <motion.div
          {...rise(0.68)}
          className="glass flex items-center gap-4 rounded-plate px-6 py-4 lg:block lg:w-[14rem] lg:py-5"
        >
          <p className="whitespace-nowrap font-display text-[2.25rem] font-extrabold leading-none tracking-[-0.04em] text-paper lg:text-[2.75rem]">
            <CountUp to={galeriaElemek.length} />
            <span className="text-flare"> db</span>
          </p>
          <p className="text-sm font-semibold leading-snug text-paper lg:mt-2">
            {szovegek.hero.tapasztalatCimke}
          </p>
        </motion.div>
      </motion.div>

      {/* beat 4 — the proof, in the first screen, running off the right edge */}
      <div className="container-site relative mt-10 w-full md:mt-14">
        <ContactSheet />
      </div>

      {/* Trust stats — quiet, on the fold's bottom rule */}
      <div className="container-site relative mt-10 w-full">
        <motion.dl
          {...rise(1.05)}
          className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-ink-line pt-6 sm:grid-cols-4"
        >
          {bizalom.map((b) => (
            <div key={b.cimke}>
              <dt className="font-display text-lg font-bold leading-none text-paper">{b.ertek}</dt>
              <dd className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
                {b.cimke}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Service area strip */}
      <div className="container-site relative mt-8 w-full">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-ink-line pt-5">
          <strong className="font-display text-sm">{szovegek.hero.teruletCimke}</strong>
          <p className="font-mono text-xs text-mist">{kontakt.megyek.join(" · ")}</p>
        </div>
      </div>
    </section>
  );
}
