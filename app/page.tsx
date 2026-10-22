import Image from "next/image";
import Link from "next/link";
import { HeroSlider } from "@/components/hero-slider";
import { LiteVideo } from "@/components/lite-video";
import { Reveal } from "@/components/reveal";
import { Accent, Emblem } from "@/components/brand";
import { Arrow, Button } from "@/components/ui";
import { RetreatsRail } from "@/components/retreats-rail";
import { QuoteMarquee } from "@/components/quote-marquee";
import { FromPrice } from "@/components/price-table";
import { dayMonth, getPriceRows, postsIn } from "@/lib/content";
import { Parallax } from "@/components/motion";

const STATS = [
  { value: "1988", label: "Ashram founded" },
  { value: "1993", label: "Open to the West" },
  { value: "3×", label: "Shakes every day" },
  { value: "9", label: "Countries with groups" },
];

// Two columns on phones, four from md. Spans are chosen so neither grid leaves a hole.
const BENTO = [
  {
    href: "/shaking-practice/bio-energy-meditation",
    title: "Bio Energy Meditation",
    text: "A life-changing practice that ignites the sacred fire within.",
    image: "/media/2025/11/Ratu-for-Tirtha.jpg",
    className: "col-span-2 row-span-2",
    big: true,
  },
  { href: "/the-ashram/ashram-in-bali", title: "The Ashram in Bali", image: "/media/2025/06/ccommodation.jpg", className: "" },
  { href: "/news/development-of-ratus-barong-temple", title: "Ratu’s Barong temple", image: "/media/2025/11/Barong-2.jpg", className: "" },
  { href: "/news/this-changed-my-life", title: "This changed my life", image: "/media/2025/11/praying-Buddha.jpg", className: "" },
  { quote: "Life is easy, life is beautiful", href: "/a-message-from-ratu", className: "" },
  {
    href: "/ratu-bagus/ratu-bagus-his-life-and-his-work",
    title: "Ratu Bagus — his life and work",
    image: "/media/2025/07/Ratu-teaching.jpg",
    className: "col-span-2",
    wide: true,
  },
  { zoom: true, href: "/shaking-near-you/shaking-on-zoom", title: "Zoom shakes", text: "Online, for experienced shakers", className: "" },
  { href: "/ratu-bagus/support-ratus-work", title: "Support Ratu’s work", image: "/media/2025/07/Lotus-2.jpg", className: "" },
];

const RHYTHM = [
  { time: "07—09", label: "Morning shake", note: "Tirtha meditation · breakfast" },
  { time: "13—15", label: "Afternoon shake", note: "Followed by lunch" },
  { time: "19—21", label: "Evening shake", note: "Tirtha meditation · dinner" },
];

const QUOTES = [
  "Let us be happy every day",
  "Your soul is like the sun, always shining",
  "Life is easy, life is beautiful",
  "Laughter is happiness",
  "We are a generator of Light & Love",
  "This is the golden time for us",
];

export default function Home() {
  const retreats = postsIn("retreats")
    .filter((r) => r.slug !== "international-shaking-agenda")
    .map((r) => {
      const place = r.title.split(/,| in /).slice(-1)[0].trim();
      return { ...r, ...dayMonth(r.subtitle), place: place === r.title ? "" : place };
    });
  const countries = postsIn("shaking-near-you").filter((p) => !["your-local-contact-and-groups", "shaking-on-zoom"].includes(p.slug));
  const from = getPriceRows()[0]?.prices ?? [40, 46, 50, 70];

  return (
    <>
      <HeroSlider />

      {/* Intro + video */}
      <section className="section pt-10 lg:pt-14">
        <div className="shell grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <Emblem className="h-14 w-14 text-saffron" />
            <h2 className="h-section mt-6">
              The key to <b className="text-saffron">happiness</b>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed">
              <strong className="font-semibold text-ink">Ratu Bagus</strong> taught shaking meditation in his ashram in Bali — a practice that frees our life energy and connects us with our soul and with nature.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-4 lg:grid-cols-2">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-4xl font-semibold tracking-[-0.04em] text-ink">{s.value}</dd>
                  <dd className="mt-1 text-sm text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.15}>
            <LiteVideo provider="youtube" id="ImI5WM3No9s" title="Welcome to the Ratu Bagus Ashram" poster="/media/2025/04/Video-overlay.jpg" />
          </Reveal>
        </div>
      </section>

      {/* Bento */}
      <section className="pb-[clamp(2.5rem,5vw,4.5rem)]">
        <div className="shell">
          <Reveal className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end lg:mb-10">
            <h2 className="h-section max-w-2xl">
              Shake, laugh <b>&amp; connect</b>
            </h2>
            <Button href="/shaking-practice" variant="ghost">
              The practice
            </Button>
          </Reveal>

          <div className="grid auto-rows-[10.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] md:grid-cols-4 lg:auto-rows-[17rem] lg:gap-4">
            {BENTO.map((b, i) =>
              "quote" in b ? (
                <Reveal key={i} delay={0.05 * i} className={b.className}>
                  <Link href={b.href} className="group flex h-full flex-col justify-between rounded-[1.25rem] bg-saffron p-4 text-white transition-colors duration-500 hover:bg-ember sm:p-6">
                    <Emblem className="h-8 w-8 text-sun sm:h-10 sm:w-10" />
                    <p className="font-script text-[1.3rem] leading-[1.1] sm:text-[1.6rem] lg:text-[1.9rem]">“{b.quote}”</p>
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                      Ratu’s messages <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                    </span>
                  </Link>
                </Reveal>
              ) : "zoom" in b ? (
                <Reveal key={i} delay={0.05 * i} className={b.className}>
                  <Link href={b.href} className="group flex h-full flex-col justify-between rounded-[1.25rem] bg-gold p-4 text-ink transition-colors duration-500 hover:bg-amber sm:p-6">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-8 w-8 sm:h-10 sm:w-10" aria-hidden>
                      <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
                      <path d="m15.5 10.5 6-3.5v10l-6-3.5" strokeLinejoin="round" />
                    </svg>
                    <span>
                      <span className="block text-lg font-semibold leading-tight">{b.title}</span>
                      <span className="mt-1 block text-sm text-ink/75">{b.text}</span>
                      <Arrow className="mt-3 h-5 w-5 transition-transform group-hover:translate-x-1.5" />
                    </span>
                  </Link>
                </Reveal>
              ) : (
                <Reveal key={i} delay={0.05 * i} className={b.className}>
                  <Link href={b.href} className="group relative block h-full overflow-hidden rounded-[1.25rem] bg-ink">
                    <Image
                      src={b.image}
                      alt=""
                      fill
                      sizes={b.big || b.wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                      className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
                      style={b.big ? { objectPosition: "50% 30%" } : undefined}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent transition-colors duration-500 group-hover:from-ember/90" />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white lg:p-6">
                      <span>
                        <span className={`block font-semibold leading-tight tracking-[-0.02em] ${b.big ? "text-[clamp(1.6rem,3vw,2.75rem)] font-light" : "text-base sm:text-lg"}`}>{b.title}</span>
                        {b.text && <span className="mt-2 block max-w-sm text-sm text-white/85 sm:text-base">{b.text}</span>}
                      </span>
                      <span className="hidden h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-white group-hover:text-ember sm:grid">
                        <Arrow className="h-4 w-4" />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Daily rhythm */}
      <section className="section bg-sand">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-4">
            <h2 className="h-section">
              A day at the <b>Ashram</b>
            </h2>
            <p className="mt-5 max-w-sm">Three shakes a day in the Taman, each followed by a shared meal with a view of Mount Agung.</p>
          </Reveal>
          <ol className="grid gap-3 sm:grid-cols-3 lg:col-span-8 lg:gap-4">
            {RHYTHM.map((r, i) => (
              <Reveal as="li" key={r.time} delay={0.08 * i} className="group flex items-center gap-5 rounded-[1.25rem] bg-cream p-5 transition-colors duration-500 hover:bg-gold sm:block sm:p-6 lg:p-7">
                <p className="w-[6.5rem] shrink-0 text-[2rem] font-semibold leading-none tracking-[-0.05em] text-saffron tabular-nums group-hover:text-ink sm:w-auto sm:text-[clamp(2.5rem,4.5vw,3.75rem)]">{r.time}</p>
                <div className="sm:mt-6">
                  <p className="font-semibold text-ink">{r.label}</p>
                  <p className="text-sm text-body group-hover:text-ink/80">{r.note}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* How to visit — the 1600px gate photo, kept at or under native size by a shallow band */}
      <Link href="/the-ashram/ashram-how-to-visit" className="group relative isolate block overflow-hidden bg-ink text-white">
        <Parallax className="absolute inset-0 -z-10">
          <Image src="/media/2025/11/Ashram-gate.jpg" alt="" fill sizes="100vw" className="object-cover" />
        </Parallax>
        <span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/5" />
        <span className="absolute inset-0 -z-10 bg-ember/55 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        <div className="shell flex min-h-[24rem] flex-col justify-end gap-6 py-12 md:flex-row md:items-end md:justify-between lg:min-h-[28rem]">
          <div>
            <p className="display text-white">How to visit</p>
            <p className="mt-4 max-w-xl text-lg text-white/90">Booking your stay · airport transfer · visa · dress code</p>
          </div>
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-white text-ember transition-transform duration-700 ease-out-expo group-hover:-rotate-45 group-hover:scale-110 lg:h-28 lg:w-28">
            <Arrow className="h-7 w-7" />
          </span>
        </div>
      </Link>

      <RetreatsRail
        retreats={retreats}
        heading={
          <h2 className="h-section max-w-3xl text-white">
            Retreats <b className="text-sun">around the world</b>
          </h2>
        }
      />

      <QuoteMarquee quotes={QUOTES} />

      {/* Stay */}
      <section className="section bg-ink text-white">
        <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="h-section text-white">
              Stay at the <b className="text-gold">Ashram</b>
            </h2>
            <div className="mt-8">
              <FromPrice prices={from} />
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/the-ashram/ashram-accommodation">Rooms &amp; prices</Button>
              <Button href="/the-ashram/ashram-contact-details" variant="outline">
                Book your stay
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-[4/3] w-full max-w-[36rem] overflow-hidden rounded-[2rem] lg:ml-auto">
            <Image src="/media/2025/04/Villa.jpg" alt="A guest villa with a covered veranda in the ashram gardens" fill sizes="(min-width: 1024px) 576px, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      {/* Near you — a scannable list; the country photos were generic stock flora */}
      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <h2 className="h-section">
              Shaking <b className="text-saffron">near you</b>
            </h2>
            <p className="mt-5 max-w-md">
              Groups across the world — and <Accent className="text-2xl text-saffron">Zoom shakes</Accent> for experienced shakers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/shaking-near-you/your-local-contact-and-groups">All local contacts</Button>
              <Button href="/shaking-near-you/shaking-on-zoom" variant="ghost">
                Zoom shakes
              </Button>
            </div>
          </Reveal>
          <Reveal as="div" delay={0.1} className="lg:col-span-7">
            <ul className="grid grid-cols-2 gap-x-5 border-t border-line sm:grid-cols-3 sm:gap-x-8">
              {countries.map((c) => (
                <li key={c.slug} className="border-b border-line">
                  <Link href={`/${c.category}/${c.slug}`} className="group flex min-h-14 items-center justify-between gap-3 py-3 font-semibold text-ink transition-colors hover:text-kiln sm:text-lg">
                    {c.title.split(" / ").slice(-1)[0].replace(/\s*\(.*\)/, "")}
                    <Arrow className="h-4 w-4 shrink-0 text-ember transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
