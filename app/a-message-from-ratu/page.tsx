import type { Metadata } from "next";
import Image from "next/image";
import { getPage, stripTags } from "@/lib/content";
import { Accent, Emblem } from "@/components/brand";
import { Reveal, RiseText } from "@/components/reveal";

export const metadata: Metadata = {
  title: "A message from Ratu",
  description: "Short messages from Ratu Bagus to keep focus and give us motivation.",
};

export default function MessagePage() {
  const page = getPage("a-message-from-ratu");
  const quotes = page.blocks.filter((b) => b.type === "text").map((b) => stripTags(b.html));
  const [lead, ...rest] = quotes;

  return (
    <>
      <section className="hero-fit grain relative isolate overflow-hidden bg-ink text-white">
        <Image src="/media/2025/11/DSCN8995-S-1600x566-1.jpg" alt="" fill priority sizes="100vw" className="animate-kenburns -z-10 object-cover opacity-55" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(30,22,18,0.5),rgba(30,22,18,0.95))]" />
        <div className="shell pt-36 pb-14 lg:pt-44 lg:pb-20">
          <h1 className="display text-white">
            <RiseText text="A message from Ratu" />
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">Short messages to keep our focus and give us motivation.</p>
          <Reveal delay={0.3}>
            <p className="mt-12 max-w-5xl font-script text-[clamp(2.25rem,5.5vw,5rem)] leading-[1.05] text-sun">“{lead}”</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <ul className="shell columns-1 gap-4 md:columns-2 xl:columns-3">
          {rest.map((q, i) => {
            // Mostly white with an accent every few cards; a period of 5 keeps the column tops from all matching
            const tone = (["saffron", "white", "gold", "white", "white"] as const)[i % 5];
            return (
            <Reveal as="li" key={q} delay={(i % 3) * 0.06} className="mb-4 break-inside-avoid">
              <figure
                className={`group rounded-[1.25rem] p-7 transition-colors duration-500 lg:p-9 ${
                  tone === "saffron" ? "bg-saffron text-white" : tone === "gold" ? "bg-gold text-ink" : "bg-white text-ink"
                }`}
              >
                <Emblem className={`h-9 w-9 ${tone === "saffron" ? "text-sun" : "text-saffron"}`} />
                <blockquote className="mt-6">
                  <Accent className={`block leading-[1.15] ${q.length > 80 ? "text-[1.6rem]" : "text-[clamp(1.9rem,2.6vw,2.4rem)]"}`}>{q}</Accent>
                </blockquote>
                <figcaption className={`mt-6 text-xs font-semibold uppercase tracking-[0.18em] ${tone === "saffron" ? "text-ink" : "text-muted"}`}>Ratu Bagus</figcaption>
              </figure>
            </Reveal>
            );
          })}
        </ul>
      </section>
    </>
  );
}
