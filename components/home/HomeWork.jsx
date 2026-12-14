import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Section, TextLink } from "@/components/home/Section";
import { workData } from "@/assets/assets";

export default function HomeWork() {
  const projects = workData.slice(0, 6);
  return (
    <Section id="work" title="Selected work" intro="A few recent projects. Open one to see it live.">
      <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => {
          const [name, ...rest] = p.title.split(" — ");
          const Card = p.liveSite ? "a" : "div";
          const props = p.liveSite ? { href: p.liveSite, target: "_blank", rel: "noopener noreferrer" } : {};
          return (
            <li key={`${p.title}-${p.liveSite}`}>
              <Card {...props} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-black/10 bg-white">
                  <Image
                    src={p.bgImage}
                    alt={`${p.title} – website screenshot`}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw"
                    className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl text-black transition-colors group-hover:text-[#2F4B3A]">{name}</h3>
                    <p className="mt-1 text-sm text-black/55">
                      {rest.length ? rest.join(" — ") : p.category}
                    </p>
                  </div>
                  {p.liveSite && <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-black/40" aria-hidden="true" />}
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
      <div className="mt-12">
        <TextLink href="/portfolio">See all {workData.length} projects</TextLink>
      </div>
    </Section>
  );
}
