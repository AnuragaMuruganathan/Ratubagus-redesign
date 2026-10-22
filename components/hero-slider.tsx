"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { SLIDES } from "@/lib/site";
import { Accent, Emblem } from "./brand";
import { Button } from "./ui";

const DURATION = 6500;
const EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSlider() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [paused, setPaused] = useState(false);
  const slide = SLIDES[index];
  const running = !hover && !paused && !reduce;

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(1), DURATION);
    return () => clearTimeout(t);
  }, [index, running, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Ratu Bagus"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={() => setHover(false)}
      className="hero-fit grain relative isolate overflow-hidden bg-ink text-white"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_0%,rgba(247,75,19,0.38),transparent_55%)]" />
      <Emblem className="pointer-events-none absolute -top-40 -right-40 -z-10 w-[36rem] text-white/[0.04] lg:w-[48rem]" />

      {/* One stable page heading; the rotating lines below are slide content */}
      <h1 className="sr-only">Ratu Bagus Ashram — Energy Meditation in Bali</h1>

      <div className="shell flex flex-1 flex-col pt-24 pb-8 lg:pt-32 lg:pb-10">
        <div className="my-auto grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12 xl:gap-16">
          {/* Words sit on solid ink so they never fight the photograph */}
          <div>
            <div
              className="flex min-h-[11rem] flex-col justify-end sm:min-h-[calc(clamp(1.6rem,4vw,2.25rem)*1.25_+_0.5rem_+_2*clamp(2.5rem,6vw,4rem))] lg:min-h-[calc(clamp(1.75rem,2.6vw,2.75rem)*1.25_+_0.5rem_+_3*clamp(2.5rem,4.2vw,4.5rem))]"
              aria-live={running ? "off" : "polite"}
              aria-atomic
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={index}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <Accent className="block text-[clamp(1.6rem,4vw,2.25rem)] leading-tight text-sun lg:text-[clamp(1.75rem,2.6vw,2.75rem)]">{slide.accent}</Accent>
                  <p className="mt-2 max-w-[24ch] text-[clamp(2.5rem,6vw,4rem)] font-light leading-[1] tracking-[-0.035em] text-white lg:max-w-none lg:text-[clamp(2.5rem,4.2vw,4.5rem)]">{slide.title}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
              <Button href={slide.href ?? "/shaking-practice"}>{slide.href ? "Read Ratu’s messages" : "Discover the practice"}</Button>
              <Button href="/the-ashram" variant="outline">
                Visit the Ashram
              </Button>
            </div>
          </div>

          {/* 16:10 keeps the ~2.5:1 banners at or under their native size and shows most of each photo */}
          <div className="relative aspect-[4/3] max-h-[max(6rem,calc(100svh-35rem))] w-full overflow-hidden rounded-[1.5rem] bg-white/5 sm:aspect-[16/9] lg:aspect-[16/10] lg:max-h-[calc(100svh-17rem)] lg:rounded-[2rem]">
            <AnimatePresence initial={false}>
              <motion.div key={slide.image} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1, ease: "easeInOut" }}>
                <motion.div className="absolute inset-0" initial={reduce ? false : { scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: DURATION / 1000 + 1, ease: "easeOut" }}>
                  <Image
                    src={slide.image}
                    alt=""
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 1120px, 200vw"
                    quality={90}
                    className="object-cover"
                    style={{ objectPosition: slide.position }}
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>
            {/* Warm the next slide's photo so the crossfade never reveals an empty frame */}
            <Image src={SLIDES[(index + 1) % SLIDES.length].image} alt="" fill loading="eager" sizes="(min-width: 1024px) 1120px, 200vw" quality={90} aria-hidden className="invisible object-cover" />
            <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10" />
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 sm:gap-5 lg:mt-10">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          aria-pressed={paused}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1 ring-white/25 transition-colors hover:bg-white hover:text-ink"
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
        <ol className="grid flex-1 grid-cols-5 gap-2 sm:gap-4">
          {SLIDES.map((s, i) => (
            <li key={s.image}>
              <button type="button" onClick={() => setIndex(i)} aria-label={`Slide ${i + 1}: ${s.label}`} aria-current={i === index} className="group block min-h-11 w-full py-3 text-left md:min-h-0">
                <span className="relative block h-[2px] overflow-hidden rounded-full bg-white/20">
                  {i === index && (
                    <motion.span
                      key={`${index}-${running}`}
                      className="absolute inset-0 origin-left bg-sun"
                      initial={{ scaleX: running ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: running ? DURATION / 1000 : 0, ease: "linear" }}
                    />
                  )}
                  {i < index && <span className="absolute inset-0 bg-white/60" />}
                </span>
                <span
                  className={`mt-3 hidden items-baseline gap-2 text-[0.8rem] font-medium tracking-wide transition-colors md:flex ${
                    i === index ? "text-white" : "text-white/55 group-hover:text-white"
                  }`}
                >
                  <span className={`tabular-nums ${i === index ? "text-sun" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="truncate">{s.label}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        </div>
      </div>

      {slide.href && (
        <Link href={slide.href} className="sr-only">
          Open: {slide.accent}
        </Link>
      )}
    </section>
  );
}
