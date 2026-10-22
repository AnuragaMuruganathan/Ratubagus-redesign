import Link from "next/link";
import type { Block } from "@/lib/content";
import { Blocks } from "./blocks";
import { Reveal } from "./reveal";
import type { PriceRow } from "./price-table";
import { SITE, whatsapp } from "@/lib/site";
import { WhatsAppIcon } from "./ui";

const slugify = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

type Chapter = { id: string; title: string | null; blocks: Block[] };

/** Splits content into chapters at its top-level headings. */
function chapters(blocks: Block[]): { level: number | null; list: Chapter[] } {
  const levels = blocks.filter((b) => b.type === "heading").map((b) => (b as { level: number }).level);
  const top = levels.length ? Math.min(...levels) : null;
  const count = top ? levels.filter((l) => l === top).length : 0;
  if (!top || count < 2) return { level: null, list: [{ id: "intro", title: null, blocks }] };

  const list: Chapter[] = [{ id: "intro", title: null, blocks: [] }];
  for (const b of blocks) {
    if (b.type === "heading" && b.level === top) list.push({ id: slugify(b.text), title: b.text, blocks: [] });
    else list[list.length - 1].blocks.push(b);
  }
  return { level: top, list: list.filter((c) => c.title || c.blocks.length) };
}

export function Article({
  blocks,
  numbered = false,
  priceRows,
  ashramContact = false,
}: {
  blocks: Block[];
  numbered?: boolean;
  priceRows?: PriceRow[];
  /** Only ashram pages get the Bali booking card; retreats and groups have their own hosts. */
  ashramContact?: boolean;
}) {
  const { list } = chapters(blocks);
  const toc = list.filter((c) => c.title);

  return (
    <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
      {toc.length > 1 && (
        <details className="group rounded-[1.25rem] bg-sand lg:hidden">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
            On this page
            <span aria-hidden className="text-kiln transition-transform group-open:rotate-45">+</span>
          </summary>
          <ol className="space-y-1 px-5 pb-4 text-[0.95rem]">
            {toc.map((c, i) => (
              <li key={c.id}>
                <a href={`#${c.id}`} className="flex min-h-10 items-center gap-3 text-ink/80">
                  <span className="w-6 shrink-0 text-xs font-semibold text-kiln tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span>{c.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </details>
      )}
      <aside className="order-2 lg:order-1 lg:col-span-4 xl:col-span-3">
        <div className="space-y-4 lg:sticky lg:top-28">
          {toc.length > 1 && (
            <nav aria-label="On this page" className="hidden rounded-[1.25rem] bg-sand p-6 lg:block">
              <ol className="space-y-1 text-[0.95rem]">
                {toc.map((c, i) => (
                  <li key={c.id}>
                    <a href={`#${c.id}`} className="group flex gap-3 rounded-lg py-1.5 text-ink/75 transition-colors hover:text-kiln">
                      <span className="w-6 shrink-0 text-xs font-semibold leading-6 text-kiln tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span>{c.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {ashramContact ? (
            <div className="rounded-[1.25rem] bg-ink p-6 text-white">
              <p className="text-lg font-semibold leading-snug">Stay at the Ashram</p>
              <p className="mt-1 text-sm text-white/70">Ketut and Sukri answer on WhatsApp.</p>
              <a href={whatsapp(SITE.contacts[0].wa)} target="_blank" rel="noopener" className="mt-5 flex min-h-11 items-center justify-center gap-2 rounded-full bg-ember px-5 text-sm font-semibold transition-colors hover:bg-kiln">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp the Ashram
              </a>
              <Link href="/the-ashram/ashram-how-to-visit" className="mt-2 flex min-h-11 items-center justify-center rounded-full border border-white/25 px-5 text-sm font-semibold transition-colors hover:border-white">
                How to visit
              </Link>
            </div>
          ) : (
            <div className="rounded-[1.25rem] bg-ink p-6 text-white">
              <p className="text-lg font-semibold leading-snug">Questions about the practice?</p>
              <p className="mt-1 text-sm text-white/70">Contact details for each event are listed on this page.</p>
              <Link href="/contact" className="mt-5 flex min-h-11 items-center justify-center rounded-full bg-ember px-5 text-sm font-semibold transition-colors hover:bg-kiln">
                Contact us
              </Link>
              <Link href="/shaking-near-you/your-local-contact-and-groups" className="mt-2 flex min-h-11 items-center justify-center rounded-full border border-white/25 px-5 text-sm font-semibold transition-colors hover:border-white">
                Local contacts
              </Link>
            </div>
          )}
        </div>
      </aside>

      <article className="order-1 min-w-0 lg:order-2 lg:col-span-8 xl:col-span-9">
        <div className="mx-auto max-w-[46rem] space-y-14 lg:space-y-16">
          {list.map((c, i) => (
            <Reveal key={c.id + i}>
              <section id={c.id} className="scroll-mt-28">
                {c.title && (
                  <h2 className="mb-6 flex items-baseline gap-4 text-[clamp(1.75rem,3vw,2.5rem)] font-light leading-tight tracking-[-0.03em]">
                    {numbered && <span className="text-[0.6em] font-semibold text-saffron tabular-nums">{String(toc.indexOf(c) + 1).padStart(2, "0")}</span>}
                    {c.title}
                  </h2>
                )}
                <Blocks blocks={c.blocks} priceRows={priceRows} />
              </section>
            </Reveal>
          ))}
        </div>
      </article>
    </div>
  );
}
