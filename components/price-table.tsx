"use client";

import { motion } from "motion/react";
import { useState } from "react";

export type PriceRow = { name: string; detail: string; prices: number[] };

const SYMBOLS = ["£", "€", "US$", "A$"];
const CODES = ["GBP", "EUR", "USD", "AUD"];

export function CurrencyToggle({ value, onChange, tone = "light" }: { value: number; onChange: (i: number) => void; tone?: "light" | "dark" }) {
  return (
    <div role="radiogroup" aria-label="Currency" className={`inline-flex rounded-full p-1 ${tone === "dark" ? "bg-white/10" : "bg-ink/[0.06]"}`}>
      {CODES.map((c, i) => (
        <button
          key={c}
          role="radio"
          aria-checked={value === i}
          type="button"
          onClick={() => onChange(i)}
          className={`relative min-h-10 rounded-full px-4 text-xs font-semibold tracking-[0.14em] transition-colors ${
            value === i ? "text-white" : tone === "dark" ? "text-white/70 hover:text-white" : "text-ink/60 hover:text-ink"
          }`}
        >
          {value === i && (
            <motion.span layoutId={`cur-${tone}`} className="absolute inset-0 rounded-full bg-ember" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
          )}
          <span className="relative">{c}</span>
        </button>
      ))}
    </div>
  );
}

export function PriceTable({ rows }: { rows: PriceRow[] }) {
  const [cur, setCur] = useState(0);
  // Only animate after a currency switch, so the server HTML shows the prices
  const [switched, setSwitched] = useState(false);
  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">Per person, per day · full board & all sessions included</p>
        <CurrencyToggle
          value={cur}
          onChange={(i) => {
            setCur(i);
            setSwitched(true);
          }}
        />
      </div>
      <ul className="not-prose divide-y divide-line overflow-hidden rounded-[1.25rem] border border-line bg-white">
        {rows.map((r) => (
          <li key={r.name + r.detail} className="flex items-center justify-between gap-6 px-5 py-4 transition-colors hover:bg-sand/60 sm:px-7">
            <div className="leading-snug">
              <p className="font-semibold text-ink">{r.name}</p>
              {r.detail && <p className="mt-0.5 text-sm text-muted">{r.detail}</p>}
            </div>
            <p className="shrink-0 text-right tabular-nums">
              <span className="text-sm text-muted">{SYMBOLS[cur]}</span>
              <motion.span key={cur} initial={switched ? { opacity: 0, y: 6 } : false} animate={{ opacity: 1, y: 0 }} className="inline-block text-2xl font-semibold text-ink">
                {r.prices[cur]}
              </motion.span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Compact “from” price with currency switch, used on the home page. */
export function FromPrice({ prices }: { prices: number[] }) {
  const [cur, setCur] = useState(0);
  const [switched, setSwitched] = useState(false);
  return (
    <div>
      <CurrencyToggle
        value={cur}
        onChange={(i) => {
          setCur(i);
          setSwitched(true);
        }}
        tone="dark"
      />
      <p className="mt-6 flex items-start gap-2 leading-none text-white">
        <span className="mt-3 text-2xl font-light">{SYMBOLS[cur]}</span>
        <motion.span key={cur} initial={switched ? { opacity: 0, y: 14 } : false} animate={{ opacity: 1, y: 0 }} className="text-[clamp(5rem,12vw,9.5rem)] font-semibold tracking-[-0.05em] tabular-nums">
          {prices[cur]}
        </motion.span>
      </p>
      <p className="mt-2 text-white/75">per person per day, from — full board & all sessions</p>
    </div>
  );
}
