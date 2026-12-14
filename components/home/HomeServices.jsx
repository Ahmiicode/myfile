import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section, TextLink } from "@/components/home/Section";
import { services } from "@/lib/services";

export default function HomeServices() {
  return (
    <Section id="services" title="What I can build" intro="Pick a service to see how I work and what is included.">
      <ul className="divide-y divide-black/10 border-y border-black/10">
        {services.slice(0, 8).map((s) => (
          <li key={s.href}>
            <Link href={s.href} className="group flex items-start justify-between gap-6 py-5 md:items-center">
              <div className="md:flex md:flex-1 md:items-center md:justify-between md:gap-10">
                <h3 className="text-xl text-black transition-colors group-hover:text-[#2F4B3A] md:text-2xl">{s.title}</h3>
                <p className="mt-1 max-w-md text-sm leading-relaxed text-black/60 md:mt-0 md:text-base">{s.description}</p>
              </div>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-black/40 transition-colors group-hover:text-[#2F4B3A] md:mt-0" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <TextLink href="/services">See all services</TextLink>
      </div>
    </Section>
  );
}
