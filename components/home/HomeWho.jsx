import { Section } from "@/components/home/Section";

const audiences = [
  "Small & medium businesses",
  "Business owners & entrepreneurs",
  "Startup founders",
  "E-commerce brands",
  "Companies needing custom software",
];

export default function HomeWho() {
  return (
    <Section id="who" title="Who I work with" tone="alt">
      <ul className="flex flex-wrap gap-3">
        {audiences.map((a) => (
          <li key={a} className="rounded-full border border-black/20 px-5 py-2 text-sm text-black/75 md:text-base">
            {a}
          </li>
        ))}
      </ul>
    </Section>
  );
}
