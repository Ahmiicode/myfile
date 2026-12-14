'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Layers, FolderOpen, BookOpen, Mail } from "lucide-react";

const items = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/about", label: "About", Icon: User },
  { href: "/services", label: "Services", Icon: Layers },
  { href: "/portfolio", label: "Work", Icon: FolderOpen },
  { href: "/blog", label: "Blog", Icon: BookOpen },
  { href: "/contact", label: "Contact", Icon: Mail },
];

// Floating bottom navigation. Links go to the separate SEO pages.
export default function FloatingNav() {
  const pathname = usePathname() || "/";
  const isActive = (href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-[#D4AF37] bg-black p-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] md:inset-x-auto md:bottom-4 md:left-1/2 md:-translate-x-1/2 md:rounded-3xl md:border-2 md:border-black md:shadow-[5px_5px_0_#D4AF37]"
    >
      <ul className="flex items-center justify-between gap-0.5 md:justify-start md:gap-1">
        {items.map(({ href, label, Icon }) => {
          const active = isActive(href);
          return (
            <li key={href} className="min-w-0 flex-1 md:flex-none">
              <Link
                href={href}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={`flex w-full flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold transition-all duration-300 md:rounded-2xl md:px-4 md:py-2.5 ${
                  active ? "bg-[#D4AF37] text-black" : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
