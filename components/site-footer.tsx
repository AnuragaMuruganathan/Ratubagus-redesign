import Image from "next/image";
import Link from "next/link";
import { Accent, Emblem, Logo } from "./brand";
import { LEGAL, NAV, SITE, whatsapp } from "@/lib/site";
import { Arrow, Button, WhatsAppIcon } from "./ui";

const DIRECTIONS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Ratu Bagus Ashram, Muncan, Selat, Karangasem, Bali")}`;

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="tracked mb-3 text-white/55">{children}</h2>;
}

export function SiteFooter() {
  return (
    <footer className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white/80">
      <div className="shell relative flex flex-1 flex-col pt-4 sm:pt-6">
        {/* Invitation — saffron is kept to large type only so white text clears contrast */}
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-saffron px-6 py-8 text-white sm:px-10 lg:px-12 lg:py-7">
          <Emblem className="pointer-events-none absolute -bottom-32 -left-24 -z-10 w-[24rem] text-white/[0.08] lg:w-[30rem]" />

          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto] lg:gap-12">
            <div>
              <p className="tracked text-ink">Muncan · Karangasem · Bali</p>
              <p className="mt-3 max-w-[20ch] text-[clamp(2rem,3.6vw,3.25rem)] font-light leading-[1] tracking-[-0.035em]">
                <Accent className="text-sun">Om Swastiastu.</Accent> Come and shake with us.
              </p>
              <p className="mt-3 max-w-md text-base leading-relaxed text-ink">
                Among the rice paddies at the foot of Mount Agung, there is always a warm welcome.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href="/the-ashram/ashram-how-to-visit" variant="light">
                  Plan your visit
                </Button>
                <Button href={whatsapp(SITE.contacts[0].wa)} variant="dark">
                  WhatsApp us
                </Button>
              </div>
            </div>

            <div className="arch relative hidden h-[15rem] w-[11.5rem] overflow-hidden ring-1 ring-white/30 ring-offset-8 ring-offset-saffron md:block lg:h-[14.5rem] lg:w-[11.5rem]">
              {/* A portrait source, so the arch shows the whole scene at native size */}
              <Image
                src="/media/2025/11/Lingam-temple-behind-tirtha.jpg"
                alt="The Lingam temple shrine in the ashram gardens"
                fill
                sizes="(min-width: 768px) 200px, 1px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Directory */}
        <div className="my-auto grid gap-8 py-7 sm:grid-cols-2 lg:grid-cols-[1.25fr_1.25fr_1.1fr_1fr] lg:gap-10">
          <div>
            <Link href="/" aria-label="Ratu Bagus home" className="inline-block text-saffron transition-colors hover:text-white">
              <Logo className="w-[150px]" />
            </Link>
            <p className="mt-3 text-sm leading-relaxed">{SITE.description}</p>
            <address className="mt-2 text-sm not-italic leading-relaxed text-white/65">{SITE.address.join(", ")}</address>
            <a
              href={DIRECTIONS}
              target="_blank"
              rel="noopener"
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-sun"
            >
              Get directions
              <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          <nav aria-label="Footer">
            <Heading>Explore</Heading>
            <ul className="grid grid-cols-2 gap-x-6">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-flex min-h-11 items-center text-[0.95rem] text-white transition-colors hover:text-sun">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Heading>Book a stay</Heading>
            <ul className="space-y-2">
              {SITE.contacts.map((c) => (
                <li key={c.name}>
                  <a
                    href={whatsapp(c.wa)}
                    target="_blank"
                    rel="noopener"
                    aria-label={`WhatsApp ${c.name}, ${c.phone}`}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 px-3 py-2 pr-4 transition-colors hover:border-white/25 hover:bg-white/[0.04]"
                  >
                    <Image src={c.photo} alt="" width={96} height={96} className="h-10 w-10 shrink-0 rounded-full object-cover object-top" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-white">{c.name}</span>
                      <span className="block text-sm tabular-nums text-white/65">{c.phone}</span>
                    </span>
                    <WhatsAppIcon className="h-5 w-5 shrink-0 text-white/50 transition-colors group-hover:text-[#25D366]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Heading>Write to us</Heading>
            <ul className="space-y-2">
              <li>
                <span className="block text-sm text-white/65">Staying at the ashram</span>
                <a href={`mailto:${SITE.email.ashram}`} className="inline-flex min-h-11 items-center break-all text-[0.95rem] text-white underline decoration-white/25 underline-offset-4 transition-colors hover:text-sun hover:decoration-sun">
                  {SITE.email.ashram}
                </a>
              </li>
              <li>
                <span className="block text-sm text-white/65">Practice &amp; website</span>
                <a href={`mailto:${SITE.email.website}`} className="inline-flex min-h-11 items-center break-all text-[0.95rem] text-white underline decoration-white/25 underline-offset-4 transition-colors hover:text-sun hover:decoration-sun">
                  {SITE.email.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-xs text-white/60 lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} Ratu Bagus Energy Meditation. All rights reserved.</p>
          <ul className="grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
