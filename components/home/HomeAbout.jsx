import { Section, TextLink } from "@/components/home/Section";

const points = [
  { title: "Clear communication", text: "You talk directly to the person building your project, and I explain things in plain language." },
  { title: "Built to last", text: "Clean code and sensible structure, so your site stays fast and easy to extend." },
  { title: "Worldwide, remote", text: "I work online with clients in different countries and agree call times that suit you." },
];

export default function HomeAbout() {
  return (
    <Section
      id="about"
      title="About me"
      intro="I'm Ahmad, a freelance MERN stack developer. I build websites, online stores and custom software for businesses, and I work independently from start to finish."
      tone="alt"
    >
      <ul className="grid gap-8 md:grid-cols-3">
        {points.map((p) => (
          <li key={p.title}>
            <h3 className="text-xl text-black">{p.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-black/65">{p.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        <TextLink href="/about">More about me</TextLink>
        <TextLink href="/remote-web-developer">Hire me remotely</TextLink>
      </div>
    </Section>
  );
}
