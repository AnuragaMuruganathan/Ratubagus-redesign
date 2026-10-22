"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./brand";
import { NAV, SITE, whatsapp } from "@/lib/site";
import { WhatsAppIcon } from "./ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Tuck away while reading down the page, come back on any upward scroll
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > 240 && y > lastY.current);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled && !open;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  const bar = open
    ? "bg-transparent text-white ring-transparent"
    : solid
      ? "bg-cream/85 text-ink ring-ink/[0.06] shadow-[0_18px_40px_-24px_rgba(30,22,18,0.45)] backdrop-blur-xl"
      : "bg-ink/25 text-white ring-white/15 backdrop-blur-md";

  return (
    <>
      <header
        onFocusCapture={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-50 pt-3 transition-transform duration-500 ease-out-expo lg:pt-4 ${
          hidden && !open ? "-translate-y-[calc(100%+1rem)]" : ""
        }`}
      >
        <div className="shell">
          <div
            className={`flex h-14 items-center justify-between gap-4 rounded-full pr-2 pl-4 ring-1 transition-[background-color,color,box-shadow] duration-500 lg:h-16 lg:pl-6 ${bar}`}
          >
            <Link href="/" aria-label="Ratu Bagus home" className={`flex h-11 shrink-0 items-center transition-colors ${solid ? "text-saffron" : "text-white"}`}>
              <Logo className="w-[132px] lg:w-[156px]" />
            </Link>

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-0.5">
                {NAV.slice(0, -1).map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-10 items-center gap-2 rounded-full px-4 text-[0.95rem] font-medium transition-colors duration-300 ${
                          active ? "bg-current/10" : "hover:bg-current/[0.07]"
                        }`}
                      >
                        {active && <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${solid ? "bg-saffron" : "bg-sun"}`} />}
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-1.5">
              <a
                href={whatsapp(SITE.contacts[0].wa)}
                target="_blank"
                rel="noopener"
                aria-label="WhatsApp the ashram"
                className="hidden h-10 w-10 place-items-center rounded-full ring-1 ring-current/20 transition-colors hover:bg-[#25D366] hover:text-white hover:ring-[#25D366] sm:grid lg:h-12 lg:w-12"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
              </a>
              <Link
                href="/contact"
                aria-current={isActive("/contact") ? "page" : undefined}
                className={`hidden h-10 items-center rounded-full px-5 text-[0.95rem] font-semibold transition-colors sm:inline-flex lg:h-12 lg:px-6 ${
                  solid ? "bg-ember text-white hover:bg-kiln" : "bg-white text-ink hover:bg-sun"
                }`}
              >
                Contact
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="relative z-[60] grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-current/10 xl:hidden"
              >
                <span className="relative block h-3 w-5">
                  <span className={`absolute left-0 top-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
                  <span className={`absolute bottom-0 left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.25rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.25rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.25rem)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-saffron text-white"
          >
            <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center pt-24 pb-10">
              <ul className="space-y-1">
                {[{ href: "/", label: "Home" }, ...NAV].map((item, i) => {
                  const active = item.href === "/" ? pathname === "/" : isActive(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-3 py-1 text-[clamp(2rem,8vw,3.25rem)] font-light leading-tight tracking-tight transition-colors hover:text-ink ${
                          active ? "text-ink" : ""
                        }`}
                      >
                        {item.label}
                        {active && <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-ink" />}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-10 border-t border-white/25 pt-6"
              >
                <p className="tracked text-ink">Book a stay</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {SITE.contacts.map((c) => (
                    <li key={c.name}>
                      <a
                        href={whatsapp(c.wa)}
                        target="_blank"
                        rel="noopener"
                        aria-label={`WhatsApp ${c.name}, ${c.phone}`}
                        className="flex items-center gap-3 rounded-2xl bg-white px-3 py-2 pr-4 text-ink transition-colors hover:bg-sun"
                      >
                        <Image src={c.photo} alt="" width={80} height={80} className="h-10 w-10 shrink-0 rounded-full object-cover object-top" />
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold">{c.name}</span>
                          <span className="block text-sm tabular-nums text-body">{c.phone}</span>
                        </span>
                        <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#1ea952]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
