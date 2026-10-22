import { Fragment, type CSSProperties, type ReactNode } from "react";

type Tag = "div" | "li" | "section" | "article";

/**
 * Fades its children up when scrolled into view. Server-rendered and visible by default:
 * the hidden start state only applies once `html.js` is set, and RevealObserver (in the
 * layout) marks each element as shown. Without JavaScript nothing is ever hidden.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: Tag;
}) {
  return (
    <Tag data-reveal="" className={className} style={{ "--reveal-delay": `${delay}s`, "--reveal-y": `${y}px` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** Splits a heading into words that rise in sequence. Screen readers get the plain text once. */
export function RiseText({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden data-rise="">
        {/* The space sits between the inline-blocks; inside one it would collapse at the box edge */}
        {words.map((w, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="rise-word">
              <span style={{ "--rise-i": i } as CSSProperties}>{w}</span>
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
