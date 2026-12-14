import Link from "next/link";
import { Plus } from "lucide-react";
import { homeFaqs } from "@/lib/faqs";

// Native <details> keeps every answer in the HTML (crawlable) without client JS.
export default function HomeFaq() {
  return (
    <section id="faq" className="relative scroll-mt-8 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-10 lg:self-start">
          <p className="mb-5 inline-flex rounded-full border border-white/10 bg-[#18181B] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#C4B5FD]">
            FAQ
          </p>
          <h2 className="text-4xl font-bold leading-[1.05] tracking-tighter text-[#F4F4F5] sm:text-5xl">
            Common <span className="text-[#C4B5FD]">questions.</span>
          </h2>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-[#A1A1AA]">
            How I work, what I build and how projects get started.
          </p>
          <Link href="/faq" className="mt-6 inline-block text-sm font-bold text-[#C4B5FD] underline decoration-[#8B5CF6] decoration-2 underline-offset-4 hover:text-white">
            See all FAQs
          </Link>
        </div>

        <div className="space-y-3">
          {homeFaqs.map((f) => (
            <details key={f.question} className="group rounded-3xl border border-white/10 bg-[#18181B] transition-colors open:border-[#8B5CF6]/60">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-bold leading-snug text-[#F4F4F5]">{f.question}</h3>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8B5CF6]/15 text-[#C4B5FD] transition-transform duration-300 group-open:rotate-45">
                  <Plus className="h-5 w-5" aria-hidden="true" />
                </span>
              </summary>
              <p className="px-6 pb-6 text-base leading-relaxed text-[#A1A1AA]">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
