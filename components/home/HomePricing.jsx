import Link from "next/link";
import { Section } from "@/components/home/Section";
import { pricingTiers } from "@/lib/pricing";

export default function HomePricing() {
  return (
    <Section id="pricing" title="Pricing" intro="Every project is different. The final quote depends on what we agree during discovery." tone="alt">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pricingTiers.map((t) => (
          <li key={t.name} className="flex flex-col rounded-lg border border-black/10 bg-white p-6">
            <h3 className="text-xl text-black">{t.name}</h3>
            <p className="mt-2 text-base font-semibold text-[#2F4B3A]">
              {t.custom ? "Custom quote" : t.from ? `Starting from ${t.from}` : "Quote on request"}
            </p>
            <ul className="mt-4 flex-1 list-disc space-y-2 pl-5 text-sm leading-relaxed text-black/65">
              {t.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <Link href="/contact" className="mt-6 self-start border-b-2 border-black pb-0.5 text-sm font-semibold hover:border-[#2F4B3A] hover:text-[#2F4B3A]">
              Get a quote
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
