import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import FaqGroups from "@/components/FaqGroups";
import { servicePages } from "@/lib/servicePages";
import { countryPages, countrySlugs } from "@/lib/countryPages";
import { faqJsonLd, serviceJsonLd } from "@/lib/seo";

const steps = [
  { title: "Discovery", text: "You tell me about your business and goals. I ask questions and suggest the right approach." },
  { title: "Quotation and plan", text: "You receive a written quotation with the scope and an estimated timeline." },
  { title: "Build with check-ins", text: "I develop in stages and share progress so you can review along the way." },
  { title: "Launch and support", text: "I help you go live and stay available for fixes and improvements." },
];

export default function CountryPage({ slug, page }) {
  const path = `/${slug}`;
  return (
    <main>
      <PageHero
        crumbs={[
          { name: "Remote Developer", href: "/remote-web-developer" },
          { name: page.country, href: path },
        ]}
        eyebrow={`Working with ${page.short} clients`}
        title={page.h1}
        highlight={page.highlight}
      >
        {page.intro}
      </PageHero>

      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-black uppercase leading-[0.95] tracking-tighter md:text-4xl">{page.why.heading}</h2>
          <div className="space-y-5 text-base font-medium leading-relaxed text-black/70 md:text-lg">
            {page.why.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <h3 className="mb-4 mt-12 text-2xl">{page.local.heading}</h3>
          <p className="text-base font-medium leading-relaxed text-black/70 md:text-lg">{page.local.text}</p>
        </div>
      </section>

      <section className="bg-[#F3F0E8] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 border-b-2 border-black pb-6 text-3xl font-black uppercase tracking-tighter md:text-4xl">
            What matters for {page.short} projects
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {page.considerations.map((c) => (
              <div key={c.title} className="border border-black/10 bg-white p-6">
                <h3 className="mb-2 text-lg font-black">{c.title}</h3>
                <p className="text-sm font-medium leading-relaxed text-black/60">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-3xl font-black uppercase tracking-tighter md:text-4xl">Services I can help with</h2>
          <ul className="flex flex-wrap gap-3">
            {page.services.map((s) => (
              <li key={s}>
                <Link
                  href={`/${s}`}
                  className="inline-block border border-black/20 px-5 py-3 text-xs font-bold uppercase tracking-widest transition-colors hover:border-black hover:bg-black hover:text-white"
                >
                  {servicePages[s].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#F3F0E8] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-3xl font-black uppercase tracking-tighter md:text-4xl">How a project works</h2>
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border-l border-black/10 pl-6">
                <span className="text-[10px] font-black text-[#2F4B3A]">0{i + 1}</span>
                <h3 className="mb-2 mt-2 text-lg font-black">{s.title}</h3>
                <p className="text-sm font-medium leading-relaxed text-black/60">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-3xl text-sm font-medium leading-relaxed text-black/60">
            I work remotely from Pakistan and don&apos;t have offices abroad. Read more about{" "}
            <Link href="/remote-web-developer" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
              working with a remote web developer
            </Link>
            , or see my{" "}
            <Link href="/portfolio" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
              portfolio
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-4xl">
          <FaqGroups groups={[{ title: `${page.country} FAQs`, items: page.faqs }]} />
        </div>
      </section>

      <section className="bg-[#F3F0E8] px-6 py-12 md:px-[10%]">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 text-[11px] font-black uppercase tracking-[0.3em] text-[#2F4B3A]">Other markets</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
            {countrySlugs
              .filter((s) => s !== slug)
              .map((s) => (
                <li key={s}>
                  <Link href={`/${s}`} className="underline decoration-[#2F4B3A] decoration-2 underline-offset-4 hover:text-[#2F4B3A]">
                    {countryPages[s].country}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <CtaBand text={`Tell me about your project and I'll reply with questions and a quotation.`} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              name: `Freelance web development for ${page.country}`,
              serviceType: "Web development",
              description: page.metaDescription,
              path,
              areaServed: [{ "@type": "Country", name: page.country }],
            })
          ),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(page.faqs)) }} />
    </main>
  );
}
