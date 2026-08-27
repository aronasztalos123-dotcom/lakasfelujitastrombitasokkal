"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/*
  Counts from zero the first time it scrolls into view. Static under reduced
  motion.

  A küszöb szándékosan fix pixel, nem százalék. A `-15%` egy 780 px magas
  telefonon 117 px-et harap le alul, és a hero számlálólapja pont abba a sávba
  esett: a szám örökre 0-n maradt mobilon, miközben asztali gépen hibátlanul
  futott. Egy fix -40 px minden képernyőmagasságon ugyanúgy viselkedik.
*/
export default function CountUp({
  to,
  duration = 1.5,
  className,
}: {
  to: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
