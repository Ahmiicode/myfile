'use client';

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Work", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

// Top header on every page: name + tagline on the left, links on the right.
export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="bg-[#F8F6F1] px-6 pt-8 md:px-12">
      <div className="mx-auto w-full max-w-6xl border-b border-black/15 pb-6">
        <div className="flex items-start justify-between">
          <Link href="/" aria-label="Builds By Ahmad – home" className="block" onClick={() => setOpen(false)}>
            <span className="block text-2xl font-semibold tracking-tight text-black md:text-3xl" style={{ fontFamily: "var(--font-serif), Georgia, serif" }}>
              Builds<span className="italic text-[#2F4B3A]">By</span>Ahmad
            </span>
            <span className="mt-0.5 block text-sm text-black/55 md:text-base">
              Full-stack &amp; AI-powered web development
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 pt-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`text-base transition-colors hover:text-[#2F4B3A] ${
                  isActive(l.href) ? "font-semibold text-[#2F4B3A]" : "text-black"
                }`}
              >
                {l.name}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="p-2 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.nav
              aria-label="Mobile"
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.25, 1, 0.5, 1] }}
              className="overflow-hidden md:hidden"
            >
              <ul className="mt-6 divide-y divide-black/10 border-t border-black/10">
                {[{ name: "Home", href: "/" }, ...links].map((l, i) => {
                  const active = l.href === "/" ? pathname === "/" : isActive(l.href);
                  return (
                    <motion.li
                      key={l.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04 }}
                    >
                      <Link
                        href={l.href}
                        className={`flex items-center justify-between py-4 text-2xl ${
                          active ? "text-[#2F4B3A]" : "text-black"
                        }`}
                        style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
                      >
                        {l.name}
                        <span aria-hidden="true" className="text-lg text-black/30">→</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <Link
                href="/contact"
                className="mb-2 mt-6 block rounded-full bg-[#2F4B3A] py-3.5 text-center text-base font-semibold text-white"
              >
                Let&apos;s talk
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
