import { Section } from "@/components/home/Section";
import highlights from "@/lib/highlights.json";

export default function HomeHighlights() {
  return (
    <Section id="highlights" title="Project Highlights">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {highlights.map((h) => (
          <li key={h.name} className="rounded-lg border border-black/10 bg-white p-6">
            <h3 className="text-xl text-black">{h.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-black/65">{h.highlight}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
