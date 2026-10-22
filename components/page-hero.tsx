import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Accent } from "./brand";
import { RiseText } from "./reveal";

/**
 * Category hero: words on ink, photo in a 16:9 frame beside them. Most sources are
 * 900–1200px banners, so a full-bleed hero would blow them up; this frame never does.
 */
export function ImageHero({ title, accent, lede, image, children }: { title: string; accent?: string; lede?: string; image: string; children?: ReactNode }) {
  return (
    <section className="hero-fit grain relative isolate overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_100%,rgba(247,75,19,0.38),transparent_55%)]" />
      <div className="shell grid items-center gap-6 pt-24 pb-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:pt-36 lg:pb-16">
        <div>
          {accent && <Accent className="block text-[clamp(1.5rem,3vw,2.5rem)] text-sun">{accent}</Accent>}
          <h1 className="mt-1 text-[clamp(2.5rem,5.4vw,5rem)] font-light leading-[1] tracking-[-0.035em] text-white">
            <RiseText text={title} />
          </h1>
          {lede && <p className="mt-5 max-w-xl text-lg text-white/85">{lede}</p>}
          {children}
        </div>
        <div className="relative aspect-[16/9] max-h-[max(8rem,calc(100svh-30rem))] w-full overflow-hidden rounded-[1.5rem] bg-white/5 lg:max-h-[calc(100svh-15rem)] lg:rounded-[2rem]">
          <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />
          <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10" />
        </div>
      </div>
    </section>
  );
}

/** Split hero for article pages: ink band, title left, arch-masked image right. */
export function ArticleHero({
  title,
  subtitle,
  image,
  crumb,
}: {
  title: string;
  subtitle?: string;
  image: string | null;
  crumb: { href: string; label: string };
}) {
  return (
    <section className="hero-fit relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(247,75,19,0.35),transparent_55%)]" />
      <div className="shell relative grid items-center gap-10 pt-32 pb-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pt-36 lg:pb-16">
        <div>
          <Link href={crumb.href} className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-sun">
            <span className="transition-transform group-hover:-translate-x-1">←</span> {crumb.label}
          </Link>
          <h1 className="mt-5 text-[clamp(2.4rem,5.4vw,5rem)] font-light leading-[1.02] tracking-[-0.035em] text-white">
            <RiseText text={title} />
          </h1>
          {subtitle && <p className="mt-5 text-lg font-semibold text-sun">{subtitle}</p>}
        </div>
        {/* Post thumbnails are 600×400 landscapes: a 3:2 frame shows them whole instead of cropping into an arch */}
        {image && (
          <div className="relative aspect-[3/2] max-h-[max(11rem,calc(100svh-26rem))] w-full max-w-[30rem] overflow-hidden rounded-[1.5rem] bg-white/5 lg:ml-auto lg:max-h-[calc(100svh-15rem)]">
            <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

/** Compact ink band for utility pages. */
export function PlainHero({ title, lede, accent }: { title: string; lede?: string; accent?: string }) {
  return (
    <section className="hero-fit relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_0%,rgba(247,75,19,0.4),transparent_55%)]" />
      <div className="shell relative pt-32 pb-12 lg:pt-40 lg:pb-16">
        {accent && <Accent className="block text-[clamp(1.5rem,3vw,2.5rem)] text-sun">{accent}</Accent>}
        <h1 className="display text-white">
          <RiseText text={title} />
        </h1>
        {lede && <p className="mt-5 max-w-2xl text-lg text-white/80">{lede}</p>}
      </div>
    </section>
  );
}
