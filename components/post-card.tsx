import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./ui";

export type CardData = {
  slug: string;
  category: string;
  title: string;
  excerpt?: string;
  subtitle?: string;
  image: string | null;
};

/** White card by default (gold walls tire the eye); gold comes in on hover. */
export function PostCard({
  post,
  priority = false,
  tone = "white",
  wide = false,
}: {
  post: CardData;
  priority?: boolean;
  tone?: "gold" | "white";
  wide?: boolean;
}) {
  return (
    <Link
      href={`/${post.category}/${post.slug}`}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] transition-[background-color,transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(206,67,16,0.55)] ${
        tone === "gold" ? "bg-gold hover:bg-amber" : "bg-white hover:bg-gold"
      } ${wide ? "lg:flex-row" : ""}`}
    >
      <div className={`relative aspect-[3/2] overflow-hidden ${wide ? "lg:aspect-auto lg:w-[58%] lg:shrink-0" : ""}`}>
        {post.image && (
          <Image
            src={post.image}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1280px) 420px, (min-width: 768px) 45vw, 100vw"
            className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]"
          />
        )}
      </div>
      {/* The wide feature keeps its content grouped in the middle instead of pinning "Read more" to the bottom */}
      <div className={`flex flex-1 flex-col gap-2 p-5 lg:p-6 ${wide ? "lg:justify-center lg:gap-3 lg:p-10" : ""}`}>
        {post.subtitle && <p className={`text-xs font-semibold uppercase tracking-[0.16em] group-hover:text-ink ${tone === "gold" ? "text-ink/80" : "text-kiln"}`}>{post.subtitle}</p>}
        <h3 className={`font-semibold leading-tight tracking-[-0.015em] text-ink ${wide ? "text-[1.3rem] lg:text-[1.75rem]" : "text-[1.3rem]"}`}>{post.title}</h3>
        {post.excerpt && <p className={`text-[0.95rem] leading-snug text-ink/75 ${wide ? "line-clamp-2 lg:line-clamp-4" : "line-clamp-2"}`}>{post.excerpt}</p>}
        <span className={`flex items-center gap-2 pt-3 text-sm font-semibold text-ink ${wide ? "mt-auto lg:mt-2" : "mt-auto"}`}>
          Read more
          <Arrow className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5" />
        </span>
      </div>
    </Link>
  );
}
