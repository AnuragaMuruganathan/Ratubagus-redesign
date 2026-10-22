import Image from "next/image";
import type { Block } from "@/lib/content";
import { stripTags } from "@/lib/content";
import { LiteVideo } from "./lite-video";
import { Button } from "./ui";
import { PriceTable, type PriceRow } from "./price-table";

type ImageBlock = Extract<Block, { type: "image" }>;
type Group = Block | { type: "gallery"; images: ImageBlock[] };

/** Adjacent images collapse into a gallery so there are no stacked, gappy single images. */
function group(blocks: Block[]): Group[] {
  const out: Group[] = [];
  for (const b of blocks) {
    const last = out[out.length - 1];
    if (b.type === "image") {
      if (last?.type === "gallery") last.images.push(b);
      else if (last?.type === "image") out[out.length - 1] = { type: "gallery", images: [last, b] };
      else out.push(b);
    } else out.push(b);
  }
  return out;
}

const html = (h: string) => ({ __html: h });

function Facts({ rows }: { rows: string[][] }) {
  return (
    <dl className="overflow-hidden rounded-[1.25rem] border border-line bg-white">
      {rows.map(([k, ...v], i) => (
        <div key={i} className="grid gap-1 border-b border-line px-5 py-4 last:border-b-0 sm:grid-cols-[10rem_1fr] sm:gap-6 sm:px-7">
          <dt className="pt-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-kiln" dangerouslySetInnerHTML={html(k)} />
          <dd className="text-ink [&_a]:text-ember [&_a]:underline [&_a]:underline-offset-2" dangerouslySetInnerHTML={html(v.join(" "))} />
        </div>
      ))}
    </dl>
  );
}

function Table({ rows, head }: { rows: string[][]; head: boolean }) {
  const [first, ...rest] = rows;
  const body = head ? rest : rows;
  return (
    <div className="overflow-x-auto rounded-[1.25rem] border border-line bg-white">
      <table className="w-full min-w-[32rem] text-left text-[0.95rem]">
        {head && (
          <thead className="bg-ink text-white">
            <tr>
              {first.map((c, i) => (
                <th key={i} scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em]" dangerouslySetInnerHTML={html(c)} />
              ))}
            </tr>
          </thead>
        )}
        <tbody className="divide-y divide-line">
          {body.map((r, i) => (
            <tr key={i} className="align-top">
              {r.map((c, j) => (
                <td key={j} className={`px-5 py-3 ${j === 0 ? "font-medium text-ink" : "tabular-nums"}`} dangerouslySetInnerHTML={html(c)} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const isLogo = (img: ImageBlock) => /logo/i.test(img.src);

function Figure({ img, className = "" }: { img: ImageBlock; className?: string }) {
  const w = img.width ?? 900;
  const h = img.height ?? 600;
  const tiny = w < 220;
  if (isLogo(img))
    return (
      <figure className="mx-auto w-fit">
        <Image src={img.src} alt={img.alt} width={w} height={h} sizes="240px" className="h-28 w-auto object-contain sm:h-32" />
      </figure>
    );
  return (
    // Never upscale past the source width — the originals are small — and centre anything narrower than the column
    <figure className={`overflow-hidden rounded-[1.25rem] bg-sand ${tiny ? "mx-auto w-28" : ""} ${className}`} style={className ? undefined : { maxWidth: w, marginInline: "auto" }}>
      <Image src={img.src} alt={img.alt} width={w} height={h} sizes="(min-width: 1024px) 760px, 100vw" className="h-full w-full object-cover" />
    </figure>
  );
}

export function Blocks({
  blocks,
  skipFirstHeading = false,
  priceRows,
}: {
  blocks: Block[];
  skipFirstHeading?: boolean;
  priceRows?: PriceRow[];
}) {
  let list = blocks;
  if (skipFirstHeading && list[0]?.type === "heading") list = list.slice(1);

  return (
    <div className="prose-rb">
      {group(list).map((b, i) => {
        switch (b.type) {
          case "heading": {
            const Tag = `h${b.level}` as "h2" | "h3" | "h4";
            return <Tag key={i}>{b.text}</Tag>;
          }
          case "text":
            // Multi-line blocks (addresses, bank details) read better as a card
            return (b.html.match(/<br\s*\/?>/g)?.length ?? 0) >= 3 ? (
              <p key={i} className="rounded-[1.25rem] border border-line bg-white px-6 py-5 leading-relaxed text-ink" dangerouslySetInnerHTML={html(b.html)} />
            ) : (
              <p key={i} dangerouslySetInnerHTML={html(b.html)} />
            );
          case "list":
            return b.ordered ? (
              <ol key={i}>{b.items.map((it, j) => <li key={j} dangerouslySetInnerHTML={html(it)} />)}</ol>
            ) : (
              <ul key={i}>{b.items.map((it, j) => <li key={j} dangerouslySetInnerHTML={html(it)} />)}</ul>
            );
          case "quote":
            return (
              <blockquote key={i} className="border-l-2 border-saffron pl-6 font-script text-2xl leading-snug text-ember" dangerouslySetInnerHTML={html(b.html)} />
            );
          case "table":
            if (priceRows && b.rows[0]?.length === 5) return <PriceTable key={i} rows={priceRows} />;
            return b.rows.every((r) => r.length === 2) && !b.head ? <Facts key={i} rows={b.rows} /> : <Table key={i} rows={b.rows} head={b.head} />;
          case "image":
            return <Figure key={i} img={b} />;
          case "gallery":
            return (
              <div key={i} className={`grid gap-3 ${b.images.length === 2 ? "sm:grid-cols-2" : "grid-cols-2 lg:grid-cols-3"}`}>
                {b.images.map((img) => (
                  <Figure key={img.src} img={img} className="aspect-[4/3]" />
                ))}
              </div>
            );
          case "video":
            return <LiteVideo key={i} provider={b.provider} id={b.id} title="Watch the video" />;
          case "audio":
            return (
              <div key={i} className="rounded-[1.25rem] bg-ink p-5 text-white">
                {b.title && <p className="mb-3 font-semibold">{b.title}</p>}
                <audio controls preload="none" src={b.src} className="w-full" />
              </div>
            );
          case "button":
            return (
              <div key={i}>
                <Button href={b.href} variant="ghost">
                  {stripTags(b.label)}
                </Button>
              </div>
            );
          case "map": {
            const src = b.src ?? `https://maps.google.com/maps?q=${encodeURIComponent(b.address ?? "")}&output=embed`;
            return (
              <iframe key={i} src={src} title="Map" loading="lazy" className="aspect-[16/10] w-full rounded-[1.25rem] border-0 bg-sand" />
            );
          }
        }
      })}
    </div>
  );
}
