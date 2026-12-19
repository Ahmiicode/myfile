import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { workData } from "@/assets/assets";

// Shows portfolio projects by exact title. Renders nothing if none match.
export default function RelatedProjects({ titles = [] }) {
  const projects = titles
    .map((t) => workData.find((p) => p.title === t))
    .filter(Boolean);
  if (projects.length === 0) return null;

  return (
    <section className="bg-[#F3F0E8] px-6 py-20 md:px-[10%] md:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 text-3xl font-black uppercase tracking-tighter md:text-4xl">Related projects</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p) => (
            <a
              key={p.liveSite}
              href={p.liveSite}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col border border-black/10 bg-white transition-colors hover:border-black"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-50">
                <Image
                  src={p.bgImage}
                  alt={`${p.title.split(" — ")[0]} preview`}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                  className="object-contain p-3"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2F4B3A]">{p.category}</p>
                <h3 className="text-base font-black leading-snug">{p.title}</h3>
                <span className="mt-auto inline-flex items-center gap-1 pt-2 text-[10px] font-black uppercase tracking-widest">
                  Visit site <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
        <Link
          href="/portfolio"
          className="mt-10 inline-block text-[11px] font-black uppercase tracking-widest underline decoration-[#2F4B3A] decoration-2 underline-offset-4 transition-colors hover:text-[#2F4B3A]"
        >
          View the full portfolio
        </Link>
      </div>
    </section>
  );
}
