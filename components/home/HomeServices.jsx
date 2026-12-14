import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";

// Featured services on the homepage (full list lives on /services).
const featured = [
  "/nextjs-development",
  "/shopify-development",
  "/wordpress-development",
  "/custom-software-development",
  "/ai-chatbot-development",
  "/crm-development",
];

export default function HomeServices() {
  const items = featured.map((href) => services.find((s) => s.href === href)).filter(Boolean);

  return (
    <section id="services" className="relative scroll-mt-8 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-white/10 bg-[#18181B] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#C4B5FD]">
              Services
            </p>
            <h2 className="text-4xl font-bold leading-[1.05] tracking-tighter text-[#F4F4F5] sm:text-5xl lg:text-6xl">
              What I can <span className="text-[#C4B5FD]">build for you.</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 self-start rounded-2xl border border-white/15 bg-[#18181B] px-6 py-3 text-sm font-bold text-[#F4F4F5] transition-all hover:-translate-y-0.5 hover:border-[#8B5CF6] md:self-auto"
          >
            View all {services.length} services <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <Link
              key={s.href}
              href={s.href}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#18181B] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8B5CF6]/70 hover:shadow-[0_0_50px_-12px_#8B5CF6]"
            >
              <span className="mb-6 text-sm font-bold text-[#8B5CF6]">/{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mb-3 text-2xl font-bold tracking-tight text-[#F4F4F5]">{s.title}</h3>
              <p className="mb-8 flex-grow text-sm leading-relaxed text-[#A1A1AA]">{s.description}</p>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#8B5CF6]/15 text-[#C4B5FD] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#8B5CF6] group-hover:text-[#09090B]">
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
