"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galeriaElemek, kategoriaCimkek, type GaleriaElem } from "@/data/galeria";

interface Props {
  /** Limit for the homepage teaser. Omit to show everything with filters. */
  limit?: number;
  szuro?: boolean;
}

export default function GalleryGrid({ limit, szuro = false }: Props) {
  const kategoriak = Array.from(new Set(galeriaElemek.map((e) => e.kategoria)));
  const [aktiv, setAktiv] = useState<string | null>(null);
  const [nyitott, setNyitott] = useState<number | null>(null);

  const lathato: GaleriaElem[] = galeriaElemek
    .filter((e) => (aktiv ? e.kategoria === aktiv : true))
    .slice(0, limit);

  const lep = useCallback(
    (n: number) =>
      setNyitott((i) => (i === null ? null : (i + n + lathato.length) % lathato.length)),
    [lathato.length],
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

  return (
    <>
      {szuro && kategoriak.length > 1 && (
        <div role="tablist" className="mb-8 flex flex-wrap gap-2">
          <button
            role="tab"
            aria-selected={aktiv === null}
            onClick={() => setAktiv(null)}
            className={`min-h-11 rounded-input border px-4 py-2.5 font-mono text-xs tracking-wider transition-colors ${
              aktiv === null
                ? "border-flare bg-flare font-semibold text-ink"
                : "border-line hover:border-ink"
            }`}
          >
            Összes
          </button>
          {kategoriak.map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={aktiv === k}
              onClick={() => setAktiv(k)}
              className={`min-h-11 rounded-input border px-4 py-2.5 font-mono text-xs tracking-wider transition-colors ${
                aktiv === k
                  ? "border-flare bg-flare font-semibold text-ink"
                  : "border-line hover:border-ink"
              }`}
            >
              {kategoriaCimkek[k] ?? k}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {lathato.map((e, i) =>
          e.src ? (
            <button
              key={e.id}
              onClick={() => setNyitott(i)}
              className="group aspect-[4/3] min-w-0 overflow-hidden rounded-card bg-surface"
              aria-label={`${e.cimke} – nagyítás`}
            >
              {/* Plain image tag: demo sites usually hotlink the client's existing
                  photos, and next/image would need every host whitelisted. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={e.thumb ?? e.src}
                alt={e.alt ?? e.cimke}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ) : (
            /* No photo yet — a labelled placeholder keeps the layout readable
               and doubles as the list of what to ask the client for. */
            <div
              key={e.id}
              className="grid aspect-[4/3] min-w-0 place-items-center rounded-card border border-dashed border-line bg-surface p-3 text-center font-mono text-[10px] uppercase tracking-wider text-slate"
            >
              {e.cimke}
            </div>
          ),
        )}
      </div>

      {nyitott !== null && lathato[nyitott]?.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galéria"
          onClick={() => setNyitott(null)}
          className="fixed inset-0 z-100 flex items-center justify-center bg-ink/95 p-6"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lathato[nyitott].src}
            alt={lathato[nyitott].alt ?? lathato[nyitott].cimke}
            className="max-h-[84vh] max-w-[92vw] rounded-card object-contain"
          />
          <button
            onClick={(ev) => { ev.stopPropagation(); setNyitott(null); }}
            aria-label="Bezárás"
            className="absolute right-6 top-6 grid size-12 place-items-center rounded-full border border-white/20 bg-white/10 text-paper"
          >
            <X size={20} />
          </button>
          <button
            onClick={(ev) => { ev.stopPropagation(); lep(-1); }}
            aria-label="Előző"
            className="absolute left-4 grid size-12 place-items-center rounded-full border border-white/20 bg-white/10 text-paper"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={(ev) => { ev.stopPropagation(); lep(1); }}
            aria-label="Következő"
            className="absolute right-4 grid size-12 place-items-center rounded-full border border-white/20 bg-white/10 text-paper"
          >
            <ChevronRight size={20} />
          </button>
          <p className="absolute bottom-6 font-mono text-xs uppercase tracking-widest text-mist">
            {lathato[nyitott].cimke} · {nyitott + 1} / {lathato.length}
          </p>
        </div>
      )}
    </>
  );
}
