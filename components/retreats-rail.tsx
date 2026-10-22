"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CardData } from "./post-card";
import { Arrow, Button } from "./ui";

type Retreat = CardData & { day: string; month: string; place: string };

/** Native snap scroller on every screen; arrow buttons page through it on pointer devices. */
export function RetreatsRail({ retreats, heading }: { retreats: Retreat[]; heading: React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const page = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step * Math.max(1, Math.floor(el.clientWidth / step)), behavior: "smooth" });
  };

  return (
    <section aria-label="Upcoming retreats" className="relative overflow-hidden bg-ink py-[clamp(3.5rem,7vw,6rem)] text-white">
      <div className="shell flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        {heading}
        <div className="flex items-center gap-3">
          <div className="hidden gap-2 md:flex">
            {[-1, 1].map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => page(dir)}
                disabled={dir < 0 ? edge.start : edge.end}
                aria-label={dir < 0 ? "Previous retreats" : "Next retreats"}
                className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-white/25 transition-colors hover:bg-white hover:text-ink disabled:pointer-events-none disabled:opacity-35"
              >
                <Arrow className={`h-5 w-5 ${dir < 0 ? "rotate-180" : ""}`} />
              </button>
            ))}
          </div>
          <Button href="/retreats">See all retreats</Button>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={update}
        className="mt-10 flex snap-x snap-mandatory scroll-px-[max(1rem,calc((100vw-88rem)/2+3rem))] gap-4 overflow-x-auto px-[max(1rem,calc((100vw-88rem)/2+3rem))] pb-2 [scrollbar-width:none] lg:mt-14 lg:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {retreats.map((r) => (
          <li key={r.slug} className="w-[78vw] shrink-0 snap-start sm:w-[22rem] lg:w-[26rem]">
            <Link
              href={`/${r.category}/${r.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-white/[0.04] ring-1 ring-white/10 transition-colors duration-500 hover:bg-ember"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                {r.image && (
                  <Image src={r.image} alt="" fill sizes="(min-width: 1024px) 416px, (min-width: 640px) 352px, 78vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                {r.day && (
                  <div className="absolute bottom-4 left-5 flex items-end gap-2 leading-none">
                    <span className="text-6xl font-semibold tracking-[-0.05em] text-sun">{r.day}</span>
                    <span className="pb-1 text-sm font-semibold uppercase tracking-[0.18em]">{r.month}</span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5 lg:p-6">
                {r.place && <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber group-hover:text-sun">{r.place}</p>}
                <h3 className="text-xl font-semibold leading-tight text-white">{r.title}</h3>
                {r.subtitle && <p className="text-sm text-white/70 group-hover:text-white/90">{r.subtitle}</p>}
                <Arrow className="mt-auto h-5 w-5 pt-1 transition-transform duration-500 group-hover:translate-x-2" />
              </div>
            </Link>
          </li>
        ))}
        <li aria-hidden className="w-px shrink-0" />
      </ul>
    </section>
  );
}
