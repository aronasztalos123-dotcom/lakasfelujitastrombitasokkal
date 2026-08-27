"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { blokkok, egysegCimke, kalkulatorBevezeto } from "@/data/kalkulator";
import { ft } from "@/lib/cn";

/*
  Generic area-driven calculator.

  Each block has a surface area, a set of line items priced per unit, and
  optional extras priced per piece. Total = sum over enabled blocks of
  (area × enabled item rates) + (extras × qty).

  Trades whose pricing does not fit this shape (hourly work, per-room, itemised
  quotes) need a different panel — see docs/06-kalkulator.md. Keep the summary
  and the disclaimer either way.
*/

type Allapot = {
  be: boolean;
  terulet: number;
  tetelek: Record<string, boolean>;
  sajatArak: Record<string, number>;
  kiegeszitok: Record<string, number>;
};

function kezdo(): Record<string, Allapot> {
  const ki: Record<string, Allapot> = {};
  for (const b of blokkok) {
    ki[b.kulcs] = {
      be: b.alapbolBe ?? false,
      terulet: 0,
      tetelek: Object.fromEntries(
        b.tetelek.map((t) => [t.id, t.kapcsolhato ? (t.alapbolBe ?? false) : true]),
      ),
      sajatArak: {},
      kiegeszitok: {},
    };
  }
  return ki;
}

export default function Kalkulator() {
  const [allapot, setAllapot] = useState<Record<string, Allapot>>(kezdo);

  const modosit = (kulcs: string, valtozas: Partial<Allapot>) =>
    setAllapot((a) => ({ ...a, [kulcs]: { ...a[kulcs], ...valtozas } }));

  const osszeg = useMemo(() => {
    let total = 0;
    for (const b of blokkok) {
      const a = allapot[b.kulcs];
      if (!a?.be) continue;

      for (const t of b.tetelek) {
        if (!a.tetelek[t.id]) continue;
        const egysegar = t.ar === "sajat" ? (a.sajatArak[t.id] ?? 0) : t.ar;
        total += egysegar * a.terulet;
      }
      for (const k of b.kiegeszitok) {
        total += (a.kiegeszitok[k.id] ?? 0) * k.ar;
      }
    }
    return total;
  }, [allapot]);

  const mezo =
    "min-h-11 w-full rounded-input border border-line bg-paper px-3 py-2 text-base outline-none focus:border-ink";

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
      <div className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold">{kalkulatorBevezeto.cim}</h2>
          <p className="mt-2 text-slate">{kalkulatorBevezeto.leiras}</p>
        </div>

        {blokkok.map((b) => {
          const a = allapot[b.kulcs];
          return (
            <section key={b.kulcs} className="rounded-card border border-line bg-paper">
              <header className="flex items-start gap-4 border-b border-line p-5">
                <span className="font-mono text-sm font-semibold text-flare-deep">
                  {b.sorszam}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold">{b.cim}</h3>
                  <p className="mt-1 text-sm text-slate">{b.osszefoglalo}</p>
                </div>
                <label className="-my-2 flex min-h-11 shrink-0 cursor-pointer items-center gap-2 py-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    className="size-4 accent-flare-deep"
                    checked={a.be}
                    onChange={(e) => modosit(b.kulcs, { be: e.target.checked })}
                  />
                  Kell
                </label>
              </header>

              {a.be && (
                <div className="space-y-5 p-5">
                  <div>
                    <label
                      className="block text-sm font-semibold"
                      htmlFor={`${b.kulcs}-terulet`}
                    >
                      {b.teruletCimke} (m²)
                    </label>
                    {b.teruletSugo && (
                      <p className="mt-1 text-xs text-slate">{b.teruletSugo}</p>
                    )}
                    <input
                      id={`${b.kulcs}-terulet`}
                      type="number"
                      min={0}
                      inputMode="decimal"
                      className={`${mezo} mt-2 max-w-40`}
                      value={a.terulet || ""}
                      onChange={(e) =>
                        modosit(b.kulcs, { terulet: Number(e.target.value) || 0 })
                      }
                    />
                  </div>

                  <ul className="space-y-3">
                    {b.tetelek.map((t) => (
                      <li key={t.id} className="flex flex-wrap items-start gap-3">
                        <label className="-my-1.5 flex min-h-11 flex-1 cursor-pointer items-start gap-3 py-1.5">
                          <input
                            type="checkbox"
                            className="mt-1 size-4 accent-flare-deep"
                            disabled={!t.kapcsolhato}
                            checked={a.tetelek[t.id] ?? false}
                            onChange={(e) =>
                              modosit(b.kulcs, {
                                tetelek: { ...a.tetelek, [t.id]: e.target.checked },
                              })
                            }
                          />
                          <span>
                            <span className="text-sm font-semibold">{t.cimke}</span>
                            {t.sugo && (
                              <span className="block text-xs text-slate">{t.sugo}</span>
                            )}
                          </span>
                        </label>

                        {t.ar === "sajat" ? (
                          <input
                            type="number"
                            min={0}
                            inputMode="decimal"
                            aria-label={`${t.cimke} – anyagár Ft/m²`}
                            placeholder="Ft/m²"
                            className={`${mezo} max-w-32`}
                            value={a.sajatArak[t.id] || ""}
                            onChange={(e) =>
                              modosit(b.kulcs, {
                                sajatArak: {
                                  ...a.sajatArak,
                                  [t.id]: Number(e.target.value) || 0,
                                },
                              })
                            }
                          />
                        ) : (
                          <span className="font-mono text-sm text-slate">
                            {ft(t.ar)}/m²
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>

                  {b.kiegeszitok.length > 0 && (
                    <ul className="space-y-3 border-t border-line pt-5">
                      {b.kiegeszitok.map((k) => (
                        <li key={k.id} className="flex flex-wrap items-center gap-3">
                          <span className="flex-1">
                            <span className="text-sm font-semibold">{k.cimke}</span>
                            {k.sugo && (
                              <span className="block text-xs text-slate">{k.sugo}</span>
                            )}
                          </span>
                          <span className="font-mono text-sm text-slate">
                            {ft(k.ar)}/{egysegCimke[k.egyseg]}
                          </span>
                          <input
                            type="number"
                            min={0}
                            inputMode="numeric"
                            aria-label={`${k.cimke} – mennyiség`}
                            className={`${mezo} max-w-24`}
                            value={a.kiegeszitok[k.id] || ""}
                            onChange={(e) =>
                              modosit(b.kulcs, {
                                kiegeszitok: {
                                  ...a.kiegeszitok,
                                  [k.id]: Number(e.target.value) || 0,
                                },
                              })
                            }
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <aside className="rounded-card border border-line bg-surface p-6 lg:sticky lg:top-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate">
          Becsült ár
        </p>
        <p className="mt-3 font-display text-4xl font-extrabold tabular-nums">
          {ft(osszeg)}
        </p>
        <p className="mt-4 text-sm text-slate">
          Tájékoztató becslés a megadott adatok alapján. A pontos ár a díjmentes
          helyszíni felmérés után derül ki.
        </p>
        <Link
          href="/kapcsolat#ajanlatkeres"
          className="mt-6 block rounded-pill bg-flare px-6 py-4 text-center font-display font-bold text-ink transition-colors hover:bg-flare-bright"
        >
          Pontos árajánlatot kérek
        </Link>
      </aside>
    </div>
  );
}
