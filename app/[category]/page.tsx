import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ImageHero } from "@/components/page-hero";
import { PostGrid } from "@/components/post-grid";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui";
import { categories, getCategory, postsIn } from "@/lib/content";
import { CATEGORY_META } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.route }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const meta = CATEGORY_META[category];
  return { title: meta?.title, description: meta?.lede, openGraph: { images: meta ? [meta.image] : [] } };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = getCategory(category);
  const meta = CATEGORY_META[category];
  if (!cat || !meta) notFound();

  const posts = postsIn(category);
  const shakeDays = category === "shaking-near-you" ? postsIn("shake-days") : [];

  return (
    <>
      <ImageHero title={meta.title} accent={meta.accent} lede={meta.lede} image={meta.image}>
        {category === "retreats" && (
          <div className="mt-8">
            <Button href="/retreats/international-shaking-agenda" variant="light">
              International shaking agenda
            </Button>
          </div>
        )}
        {category === "shaking-near-you" && (
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/shaking-near-you/your-local-contact-and-groups" variant="light">
              Local contacts &amp; groups
            </Button>
            <Button href="/shaking-near-you/shaking-on-zoom" variant="outline">
              Zoom shakes
            </Button>
          </div>
        )}
      </ImageHero>

      <section className="section">
        <div className="shell">
          <PostGrid posts={posts.filter((p) => !(category === "retreats" && p.slug === "international-shaking-agenda"))} />
        </div>
      </section>

      {shakeDays.length > 0 && (
        <section className="section bg-sand">
          <div className="shell">
            <Reveal className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end lg:mb-10">
              <h2 className="h-section">
                UK <b>shake days</b>
              </h2>
              <p className="max-w-md md:text-right">Always contact the host before your first visit — dates can change.</p>
            </Reveal>
            <PostGrid posts={shakeDays} tone="white" />
          </div>
        </section>
      )}
    </>
  );
}
