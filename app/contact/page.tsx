import type { Metadata } from "next";
import Image from "next/image";
import { PlainHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { WhatsAppIcon } from "@/components/ui";
import { SITE, whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book your stay at the Ratu Bagus Ashram or ask about the practice.",
};

const MAP = `https://maps.google.com/maps?hl=en&q=${encodeURIComponent("Ratu Bagus Ashram, Muncan, Selat, Karangasem, Bali")}&z=13&output=embed`;

export default function ContactPage() {
  return (
    <>
      <PlainHero accent="Om Swastiastu" title="Get in touch" lede="Book your stay with the ashram directly, or write to us about the practice and the website." />

      <section className="section">
        <div className="shell grid gap-4 lg:grid-cols-12">
          <Reveal className="rounded-[1.25rem] bg-ink p-7 text-white lg:col-span-5 lg:p-10">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-light tracking-[-0.03em] text-white">
              Stay at the <b className="font-semibold text-gold">Ashram</b>
            </h2>
            <p className="mt-2 text-white/70">Write about a month ahead · minimum stay of five days.</p>

            <ul className="mt-8 space-y-3">
              {SITE.contacts.map((c) => (
                <li key={c.name}>
                  <a href={whatsapp(c.wa)} target="_blank" rel="noopener" className="group flex items-center gap-4 rounded-2xl bg-white/[0.06] p-3 pr-5 transition-colors hover:bg-ember">
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white/10">
                      <Image src={c.photo} alt={c.name} fill sizes="56px" className="object-cover object-top" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{c.name}</span>
                      <span className="block text-sm text-white/70 group-hover:text-white">{c.phone}</span>
                    </span>
                    <WhatsAppIcon className="h-6 w-6 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>

            <a href={`mailto:${SITE.email.ashram}`} className="mt-3 flex min-h-12 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-sun">
              {SITE.email.ashram}
            </a>

            <address className="mt-8 border-t border-white/15 pt-6 text-sm not-italic leading-relaxed text-white/75">
              {SITE.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </Reveal>

          <Reveal delay={0.1} className="rounded-[1.25rem] bg-sand p-7 lg:col-span-7 lg:p-10">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-light tracking-[-0.03em]">
              Send an <b className="font-semibold text-saffron">enquiry</b>
            </h2>
            <p className="mt-2 mb-8">
              Questions about the practice or the website? Write to{" "}
              <a href={`mailto:${SITE.email.website}`} className="font-semibold text-kiln underline underline-offset-2">
                {SITE.email.website}
              </a>
              .
            </p>
            <ContactForm />
          </Reveal>

          <Reveal className="lg:col-span-12">
            <iframe src={MAP} title="Map of the Ratu Bagus Ashram" loading="lazy" className="h-[22rem] w-full rounded-[1.25rem] border-0 bg-sand lg:h-[26rem]" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
