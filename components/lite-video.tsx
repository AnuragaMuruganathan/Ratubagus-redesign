"use client";

import Image from "next/image";
import { useState } from "react";

/** Poster first; the YouTube/Vimeo iframe only loads on click. */
export function LiteVideo({
  provider,
  id,
  title,
  poster,
  className = "",
}: {
  provider: "youtube" | "vimeo";
  id: string;
  title: string;
  poster?: string;
  className?: string;
}) {
  const [play, setPlay] = useState(false);
  const src =
    provider === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`
      : `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`;
  const thumb = poster ?? (provider === "youtube" ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : undefined);

  return (
    <div className={`group relative aspect-video overflow-hidden rounded-[1.25rem] bg-ink ${className}`}>
      {play ? (
        <iframe
          src={src}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="absolute inset-0 h-full w-full text-left" aria-label={`Play video: ${title}`}>
          {thumb ? (
            <Image src={thumb} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" unoptimized={thumb.startsWith("http")} />
          ) : (
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#f39200,#ce4310_60%,#1e1612)]" />
          )}
          <span className="absolute inset-0 bg-ink/30 transition-colors duration-500 group-hover:bg-saffron/60" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white text-saffron shadow-2xl transition-transform duration-500 ease-out-expo group-hover:scale-110 lg:h-24 lg:w-24">
              <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.4s]" />
              <svg viewBox="0 0 24 24" className="relative ml-1 h-7 w-7" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
          <span className="absolute bottom-5 left-5 right-5 text-sm font-semibold text-white lg:bottom-7 lg:left-7">{title}</span>
        </button>
      )}
    </div>
  );
}
