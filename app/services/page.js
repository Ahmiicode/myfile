import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { services } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Web Development & Software Services",
  description:
    "Freelance web development services by Ahmad Naeem: Next.js, React, Shopify, WordPress, WooCommerce, MERN stack, custom software, CRM and website maintenance.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ name: "Services", href: "/services" }]}
        eyebrow="What I do"
        title="Web development &"
        highlight="software services"
      >
        From business websites and online stores to custom software, here is what I can build for you. Not sure
        which one you need? <Link href="/contact" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">Tell me about your project</Link> and I&apos;ll
        suggest the right approach.
      </PageHero>

      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-3xl font-black uppercase tracking-tighter md:text-5xl">
            Ways I can help
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <article
                key={s.href}
                className="group flex flex-col border border-black/10 bg-[#F3F0E8] p-8 transition-colors duration-300 hover:border-black"
              >
                <span className="mb-4 text-[10px] font-black text-black/30">/{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mb-3 text-2xl font-black tracking-tight transition-colors group-hover:text-[#2F4B3A] md:text-3xl">
                  {s.title}
                </h3>
                <p className="mb-5 text-sm font-medium leading-relaxed text-black/70">{s.description}</p>
                <p className="mb-8 flex-grow border-l-2 border-[#2F4B3A] pl-4 text-sm font-medium leading-relaxed text-black/60">
                  <span className="font-black text-black">Business benefit: </span>
                  {s.benefit}
                </p>
                <Link
                  href={s.href}
                  className="inline-flex items-center gap-2 self-start text-[11px] font-black uppercase tracking-widest text-black transition-colors hover:text-[#2F4B3A]"
                >
                  Learn more about {s.title.toLowerCase()} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-12 text-sm font-medium text-black/60">
            Want to see examples first? Browse the{" "}
            <Link href="/portfolio" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
              portfolio
            </Link>{" "}
            , read the{" "}
            <Link href="/faq" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
              FAQs
            </Link>{" "}
            or learn how I{" "}
            <Link href="/remote-web-developer" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
              work remotely with businesses worldwide
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
