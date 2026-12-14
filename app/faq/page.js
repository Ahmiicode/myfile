import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import FaqGroups from "@/components/FaqGroups";
import { faqGroups, allFaqs } from "@/lib/faqs";
import { pageMeta, faqJsonLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Web Development FAQs",
  description:
    "Answers to common questions about hiring a web developer: services, Next.js and React, Shopify and WordPress, custom software, timelines, pricing and support.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ name: "FAQ", href: "/faq" }]}
        eyebrow="Common questions"
        title="Frequently asked"
        highlight="questions"
      >
        Everything you might want to know before starting a project. Can&apos;t find your answer? Just{" "}
        <Link href="/contact" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
          get in touch
        </Link>
        .
      </PageHero>

      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-28">
        <div className="mx-auto max-w-4xl">
          <FaqGroups groups={faqGroups} />
        </div>
      </section>

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(allFaqs)) }}
      />
    </main>
  );
}
