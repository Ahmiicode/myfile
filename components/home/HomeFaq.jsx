import { Plus } from "lucide-react";
import { Section, TextLink } from "@/components/home/Section";
import { homeFaqs } from "@/lib/faqs";

// Native <details> keeps every answer in the HTML for search engines.
export default function HomeFaq() {
  return (
    <Section id="faq" title="Common questions" tone="alt">
      <div className="divide-y divide-black/10 border-y border-black/10">
        {homeFaqs.map((f) => (
          <details key={f.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg text-black md:text-xl [&::-webkit-details-marker]:hidden">
              <span className="font-medium">{f.question}</span>
              <Plus aria-hidden="true" className="h-5 w-5 shrink-0 text-[#2F4B3A] transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-black/65">{f.answer}</p>
          </details>
        ))}
      </div>
      <div className="mt-8">
        <TextLink href="/faq">More questions</TextLink>
      </div>
    </Section>
  );
}
