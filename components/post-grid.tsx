import { Reveal } from "./reveal";
import { PostCard, type CardData } from "./post-card";

/**
 * Three-column grid that never leaves an empty cell: depending on the count,
 * the first (and sometimes last) card spans two columns as a wide feature.
 */
export function PostGrid({ posts, tone = "white" }: { posts: CardData[]; tone?: "gold" | "white" }) {
  const n = posts.length;
  const wideFirst = n > 2 && n % 3 !== 0;
  const wideLast = n > 3 && n % 3 === 1;
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 lg:gap-4 ${n === 2 ? "" : "lg:grid-cols-3"}`}>
      {posts.map((p, i) => {
        const wide = (wideFirst && i === 0) || (wideLast && i === n - 1);
        return (
          <Reveal as="li" key={p.slug} delay={Math.min(i, 6) * 0.05} className={wide ? "sm:col-span-2" : ""}>
            <PostCard post={p} priority={i < 3} tone={tone} wide={wide} />
          </Reveal>
        );
      })}
    </ul>
  );
}
