import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "light" | "dark" | "outline" | "ghost";

const variants: Record<Variant, string> = {
  // Ember, not saffron: white text needs the darker fill to reach 4.5:1
  solid: "bg-ember text-white hover:bg-kiln",
  dark: "bg-ink text-white hover:bg-white hover:text-ink",
  light: "bg-white text-ink hover:bg-sun",
  outline: "border border-current text-current hover:bg-white hover:text-ink hover:border-white",
  ghost: "border border-ink/15 text-ink hover:border-ember hover:text-kiln",
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Button({
  href,
  children,
  variant = "solid",
  className = "",
  ...rest
}: { href: string; children: ReactNode; variant?: Variant; className?: string } & Omit<ComponentProps<"a">, "href">) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-[0.95rem] font-semibold no-underline transition-colors duration-300 ${variants[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="relative flex h-4 w-4 overflow-hidden">
        <Arrow className="absolute inset-0 h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-5" />
        <Arrow className="absolute inset-0 h-4 w-4 -translate-x-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0" />
      </span>
    </>
  );
  const external = /^(https?:|mailto:|tel:)/.test(href) || href.endsWith(".pdf");
  if (external)
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} {...rest}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}
