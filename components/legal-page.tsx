import { PlainHero } from "./page-hero";
import { Blocks } from "./blocks";
import { getPage } from "@/lib/content";

export function LegalPage({ slug, title }: { slug: string; title?: string }) {
  const page = getPage(slug);
  return (
    <>
      <PlainHero title={title ?? page.title} />
      <section className="section">
        <div className="shell">
          <div className="max-w-3xl">
            <Blocks blocks={page.blocks} skipFirstHeading />
          </div>
        </div>
      </section>
    </>
  );
}
