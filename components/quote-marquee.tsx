"use client";

import { useState } from "react";
import { Emblem } from "./brand";

export function QuoteMarquee({ quotes }: { quotes: string[] }) {
  const [paused, setPaused] = useState(false);
  const row = [...quotes, ...quotes];
  return (
    <section aria-label="Messages from Ratu" className="relative overflow-hidden bg-gold py-8 text-ink lg:py-10">
      <ul
        className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]"
        style={paused ? { animationPlayState: "paused" } : undefined}
      >
        {row.map((q, i) => (
          <li key={i} aria-hidden={i >= quotes.length} className="flex shrink-0 items-center gap-10">
            <span className="font-script text-[clamp(1.75rem,3.4vw,3rem)] leading-none whitespace-nowrap">{q}</span>
            <Emblem className="h-9 w-9 text-ember" />
          </li>
        ))}
      </ul>
      {/* Moving content longer than 5s needs a way to stop it (WCAG 2.2.2) */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play scrolling messages" : "Pause scrolling messages"}
        aria-pressed={paused}
        className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-ink text-white shadow-lg transition-colors hover:bg-ember lg:right-6"
      >
        {paused ? (
          <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
          </svg>
        )}
      </button>
    </section>
  );
}
