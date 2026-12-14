import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import FaqGroups from "@/components/FaqGroups";
import { countryPages, countrySlugs } from "@/lib/countryPages";
import { servicePages, serviceSlugs } from "@/lib/servicePages";
import { SITE, pageMeta, faqJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Hire a Remote Freelance Web Developer",
  description:
    "Remote freelance web developer for startups and businesses worldwide: Next.js, React, Shopify, WordPress, custom software and AI integration. Request a quotation.",
  path: "/remote-web-developer",
});

const otherMarkets = ["Europe"];

const collaboration = [
  { title: "Clear communication", text: "We talk by email, WhatsApp or video call, whichever you prefer, and I write down what we agree so nothing gets lost." },
  { title: "Regular progress updates", text: "You see the work as it develops and can give feedback before it's finished, not only at the end." },
  { title: "Time zones", text: "I'm on Pakistan Standard Time (UTC+5). Calls can be scheduled around your working day, and written updates keep things moving between calls." },
  { title: "Plain-language explanations", text: "I explain technical choices in simple terms, so you can make decisions without needing a technical background." },
];

const steps = [
  { title: "Discovery", text: "You tell me about your business and goals. I ask questions and suggest the right approach." },
  { title: "Quotation and plan", text: "You receive a written quotation with the scope and an estimated timeline." },
  { title: "Build with check-ins", text: "I develop in stages and share progress so you can review along the way." },
  { title: "Launch and support", text: "I help you go live and remain available for fixes and improvements afterwards." },
];

const faqs = [
  { question: "Where are you based, and do you have offices abroad?", answer: "I'm a freelance developer based in Pakistan and I work remotely. I don't have offices in other countries, which keeps the work direct and simple." },
  { question: "Can you work with a company in my country?", answer: "Yes. I work remotely with businesses and startups in the USA, UK, UAE, Saudi Arabia, Canada, Australia, Europe and elsewhere." },
  { question: "How do we communicate across time zones?", answer: "By email, WhatsApp or video calls at times that suit both of us, with written updates in between so progress doesn't wait on a meeting." },
  { question: "How do you charge?", answer: "I quote per project after understanding the scope, rather than using a fixed price list. Payment terms are agreed before work starts." },
  { question: "What languages do you work in?", answer: "I communicate in English." },
  { question: "Can you work alongside my existing team or designer?", answer: "Yes. I can build from your designs or work with your developers on a specific part of a project." },
];

export default function RemoteWebDeveloperPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ name: "Remote Web Developer", href: "/remote-web-developer" }]}
        eyebrow="Work with me remotely"
        title="Remote web developer for"
        highlight="businesses worldwide"
      >
        I'm a freelance full-stack web developer who works remotely with startups and businesses around the world, building websites, online stores, web applications and AI-powered features.
      </PageHero>

      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-black uppercase leading-[0.95] tracking-tighter md:text-4xl">
            Who I work with
          </h2>
          <div className="space-y-5 text-base font-medium leading-relaxed text-black/70 md:text-lg">
            <p>
              I work with startup founders, small and medium businesses, e-commerce brands and companies that need
              custom software. Typical projects include a new company website, a Shopify or WooCommerce store, a
              customer portal, an internal tool or an AI chatbot for a website.
            </p>
            <p>
              My clients can be anywhere. I'm open to projects from businesses in:
            </p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-3">
            {countrySlugs.map((s) => (
              <li key={s}>
                <Link
                  href={`/${s}`}
                  className="inline-block border border-black/20 px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-black/70 transition-colors hover:border-black hover:bg-black hover:text-white"
                >
                  {countryPages[s].country}
                </Link>
              </li>
            ))}
            {otherMarkets.map((m) => (
              <li key={m} className="border border-black/20 px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-black/70">
                {m}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm font-medium text-black/60">
            I don't have offices in these countries. All work is done remotely.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F0E8] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 border-b-2 border-black pb-6 text-3xl font-black uppercase tracking-tighter md:text-4xl">
            How remote collaboration works
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {collaboration.map((c) => (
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
          <h2 className="mb-10 text-3xl font-black uppercase tracking-tighter md:text-4xl">Development process</h2>
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border-l border-black/10 pl-6">
                <span className="text-[10px] font-black text-[#2F4B3A]">0{i + 1}</span>
                <h3 className="mb-2 mt-2 text-lg font-black">{s.title}</h3>
                <p className="text-sm font-medium leading-relaxed text-black/60">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#F3F0E8] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-3xl font-black uppercase tracking-tighter md:text-4xl">Services available</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {serviceSlugs.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/${slug}`}
                  className="block border border-black/10 bg-[#F8F6F1] px-5 py-4 text-sm font-bold transition-colors hover:border-black hover:text-[#2F4B3A]"
                >
                  {servicePages[slug].name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm font-medium text-black/60">
            See examples in the{" "}
            <Link href="/portfolio" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
              portfolio
            </Link>{" "}
            or contact me directly at{" "}
            <a href={`mailto:${SITE.email}`} className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-4xl">
          <FaqGroups groups={[{ title: "Working with a remote developer", items: faqs }]} />
        </div>
      </section>

      <CtaBand
        title="Start your project"
        text="Tell me about your business and what you want to build, and I'll reply with questions and a quotation."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              name: "Remote Web Development",
              serviceType: "Remote web development",
              description: metadata.description,
              path: "/remote-web-developer",
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
    </main>
  );
}
