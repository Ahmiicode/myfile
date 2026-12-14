import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import FaqGroups from "@/components/FaqGroups";
import RelatedProjects from "@/components/RelatedProjects";
import { servicePages } from "@/lib/servicePages";
import { faqJsonLd, serviceJsonLd } from "@/lib/seo";

const link =
  "font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4 hover:text-[#2F4B3A]";

export default function ServicePage({ slug, page }) {
  const path = `/${slug}`;
  return (
    <main>
      <PageHero
        crumbs={[
          { name: "Services", href: "/services" },
          { name: page.name, href: path },
        ]}
        eyebrow="Service"
        title={page.h1}
        highlight={page.highlight}
      >
        {page.intro}
      </PageHero>

      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-black uppercase leading-[0.95] tracking-tighter md:text-4xl">
            {page.problem.heading}
          </h2>
          <div className="space-y-5 text-base font-medium leading-relaxed text-black/70 md:text-lg">
            {page.problem.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F3F0E8] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 border-b-2 border-black pb-6 text-3xl font-black uppercase tracking-tighter md:text-4xl">
            {page.build.heading}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {page.build.items.map((item) => (
              <div key={item.title} className="border border-black/10 bg-white p-6">
                <h3 className="mb-2 text-lg font-black">{item.title}</h3>
                <p className="text-sm font-medium leading-relaxed text-black/60">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 text-3xl font-black uppercase tracking-tighter md:text-4xl">Business benefits</h2>
            <ul className="space-y-6">
              {page.benefits.map((b) => (
                <li key={b.title} className="border-l-2 border-[#2F4B3A] pl-5">
                  <h3 className="mb-1 text-lg font-black">{b.title}</h3>
                  <p className="text-sm font-medium leading-relaxed text-black/60">{b.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-8 text-3xl font-black uppercase tracking-tighter md:text-4xl">{page.fit.heading}</h2>
            <ul className="space-y-4">
              {page.fit.items.map((i) => (
                <li key={i} className="border border-black/10 bg-[#F3F0E8] p-5 text-sm font-medium leading-relaxed text-black/70">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F0E8] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-3xl font-black uppercase tracking-tighter md:text-4xl">How a project works</h2>
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {page.process.map((s, i) => (
              <li key={s.title} className="border-l border-black/10 pl-6">
                <span className="text-[10px] font-black text-[#2F4B3A]">0{i + 1}</span>
                <h3 className="mb-2 mt-2 text-lg font-black">{s.title}</h3>
                <p className="text-sm font-medium leading-relaxed text-black/60">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-3xl text-sm font-medium leading-relaxed text-black/60">
            I work remotely with businesses worldwide, in English, and agree call times that suit your time zone.
            Read more about{" "}
            <Link href="/remote-web-developer" className={link}>
              working with a remote web developer
            </Link>
            .
          </p>
        </div>
      </section>

      <RelatedProjects titles={page.projects} />

      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-4xl">
          <FaqGroups groups={[{ title: `${page.name} FAQs`, items: page.faqs }]} />
        </div>
      </section>

      <section className="bg-[#F3F0E8] px-6 py-16 md:px-[10%]">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-[11px] font-black uppercase tracking-[0.3em] text-[#2F4B3A]">Related services</h2>
          <ul className="flex flex-wrap gap-3">
            {page.related.map((r) => (
              <li key={r}>
                <Link
                  href={`/${r}`}
                  className="inline-block border border-black/20 px-5 py-3 text-xs font-bold uppercase tracking-widest transition-colors hover:border-black hover:bg-black hover:text-white"
                >
                  {servicePages[r].name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/services"
                className="inline-block px-5 py-3 text-xs font-bold uppercase tracking-widest underline decoration-[#2F4B3A] decoration-2 underline-offset-4"
              >
                All services
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand text={`Tell me about your ${page.name.toLowerCase()} project and I'll reply with questions and a quotation.`} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              name: page.name,
              serviceType: page.name,
              description: page.metaDescription,
              path,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(page.faqs)) }}
      />
    </main>
  );
}
