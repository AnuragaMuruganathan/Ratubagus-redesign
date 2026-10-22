import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleHero } from "@/components/page-hero";
import { Article } from "@/components/article";
import { PostGrid } from "@/components/post-grid";
import { Reveal } from "@/components/reveal";
import { getPost, getPriceRows, postIndex, relatedPosts } from "@/lib/content";
import { CATEGORY_META } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return postIndex.map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, openGraph: { images: post.image ? [post.image] : [] } };
}

const NUMBERED = new Set(["ashram-how-to-visit"]);

export default async function PostPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const post = getPost(slug);
  if (!post || post.category !== category) notFound();

  const meta = CATEGORY_META[category];
  const related = relatedPosts(post, 3);
  // The lead image already sits in the hero — don't repeat it as the first block
  const blocks = post.blocks[0]?.type === "image" && post.blocks[0].src === post.image ? post.blocks.slice(1) : post.blocks;

  return (
    <>
      <ArticleHero title={post.title} subtitle={post.subtitle} image={post.image} crumb={{ href: `/${category}`, label: meta?.title ?? "Back" }} />

      <section className="section">
        <Article
          blocks={blocks}
          numbered={NUMBERED.has(slug)}
          priceRows={slug === "ashram-accommodation" ? getPriceRows() : undefined}
          ashramContact={["the-ashram", "shaking-practice", "ratu-bagus"].includes(category)}
        />
      </section>

      {related.length > 0 && (
        <section className="section bg-sand">
          <div className="shell">
            <Reveal className="mb-8 lg:mb-10">
              <h2 className="h-section">
                More from <b>{meta?.title ?? "here"}</b>
              </h2>
            </Reveal>
            <PostGrid posts={related} tone="white" />
          </div>
        </section>
      )}
    </>
  );
}
