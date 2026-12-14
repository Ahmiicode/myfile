import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { workData } from "@/assets/assets";

const FEATURED = 6;

// Featured projects on the homepage (full list lives on /portfolio).
export default function HomeWork() {
  const projects = workData.slice(0, FEATURED);

  return (
    <section id="work" className="relative scroll-mt-8 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-white/10 bg-[#18181B] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#C4B5FD]">
              Portfolio
            </p>
            <h2 className="text-4xl font-bold leading-[1.05] tracking-tighter text-[#F4F4F5] sm:text-5xl lg:text-6xl">
              Selected <span className="text-[#C4B5FD]">work.</span>
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 self-start rounded-2xl bg-[#8B5CF6] px-6 py-3 text-sm font-bold text-[#09090B] transition-all hover:-translate-y-0.5 hover:bg-[#C4B5FD] md:self-auto"
          >
            View all {workData.length} projects <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <a
              key={p.liveSite}
              href={p.liveSite}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#18181B] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8B5CF6]/70 hover:shadow-[0_0_50px_-12px_#8B5CF6]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#09090B]">
                <Image
                  src={p.bgImage}
                  alt={`${p.title} – website screenshot`}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  priority={i < 2}
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <span className="self-start rounded-full border border-[#8B5CF6]/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#C4B5FD]">
                  {p.category}
                </span>
                <h3 className="text-xl font-bold leading-snug tracking-tight text-[#F4F4F5]">{p.title}</h3>
                <p className="line-clamp-2 text-sm leading-relaxed text-[#A1A1AA]">{p.description}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-[#C4B5FD]">
                  Visit site <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
