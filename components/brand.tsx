import type { ReactNode } from "react";

/** The original white PNG wordmark, rendered via CSS mask so it takes `currentColor`. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span role="img" aria-label="Ratu Bagus — Energy Meditation" className={`brand-mask block aspect-[361/101] ${className}`} />
  );
}

/** The circular twin-dragon emblem cropped from the same logo file. */
export function Emblem({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`emblem-mask block ${className}`} />;
}

/** Oleo Script, the original site's heading face — reserved for signature words. */
export function Accent({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`font-script font-normal tracking-normal ${className}`}>{children}</span>;
}
