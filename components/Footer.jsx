import Link from "next/link";

const pages = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "FAQ", href: "/faq" },
  { name: "Remote Developer", href: "/remote-web-developer" },
  { name: "Contact", href: "/contact" },
];

const markets = [
  { name: "USA", href: "/freelance-web-developer-usa" },
  { name: "UK", href: "/freelance-web-developer-uk" },
  { name: "UAE", href: "/freelance-web-developer-uae" },
  { name: "Saudi Arabia", href: "/freelance-web-developer-saudi-arabia" },
  { name: "Canada", href: "/freelance-web-developer-canada" },
  { name: "Australia", href: "/freelance-web-developer-australia" },
];

const socials = [
  { name: "GitHub", url: "https://github.com/Ahmiicode" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/ahmad-naeem-b94151326/" },
  { name: "Instagram", url: "https://www.instagram.com/__codewith.ahmad/profilecard" },
];

// Minimal footer: brand + email, page links, socials, copyright.
export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[#F3F0E8] px-6 pb-8 pt-16 text-black selection:bg-[#2F4B3A] selection:text-white md:px-12">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-2xl font-black tracking-tighter">
              Builds<span className="text-[#2F4B3A]">ByAhmad</span>
            </p>
            <p className="mt-2 max-w-xs text-sm font-medium leading-relaxed text-black/55">
              MERN stack web developer building websites and custom software for clients worldwide.
            </p>
            <a
              href="mailto:ahmednaeem0710@gmail.com"
              className="mt-5 inline-block break-all text-sm font-semibold text-black transition-colors hover:text-[#2F4B3A]"
            >
              ahmednaeem0710@gmail.com
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-4 md:grid-cols-2">
            {pages.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-black/60 transition-colors hover:text-[#2F4B3A]"
              >
                {l.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-black/10 pt-6 text-[11px] font-medium text-black/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Builds By Ahmad</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            {markets.map((m) => (
              <Link key={m.href} href={m.href} className="transition-colors hover:text-[#2F4B3A]">
                Web Developer {m.name}
              </Link>
            ))}
          </p>
          <ul className="flex gap-5">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium transition-colors hover:text-[#2F4B3A]"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
