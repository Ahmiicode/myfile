import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { assets } from "@/assets/assets";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Ahmad Naeem, MERN Stack Developer",
  description:
    "Learn about Ahmad Naeem, a freelance MERN stack web developer from Pakistan building Next.js, React, Shopify and WordPress websites and custom software for clients worldwide.",
  path: "/about",
});

const technologies = [
  { group: "Front end", items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"] },
  { group: "Back end & data", items: ["Node.js", "Express", "MongoDB", "Firebase"] },
  { group: "E-commerce & CMS", items: ["Shopify", "WordPress", "WooCommerce"] },
  { group: "Tools", items: ["Git", "Figma", "VS Code"] },
];

const approach = [
  { title: "Understand", text: "We start with your business, your customers and what you want the website or software to achieve." },
  { title: "Plan", text: "I outline the pages or features, the technology and a realistic timeline before building anything." },
  { title: "Build", text: "I develop in clear steps and share progress, so you can give feedback along the way." },
  { title: "Launch & support", text: "I test across devices, help with going live and stay available for fixes and improvements afterwards." },
];

const clients = [
  "Small and medium businesses that need a professional website",
  "Business owners and entrepreneurs getting started online",
  "Startup founders building a first product",
  "E-commerce brands on Shopify or WooCommerce",
  "Companies that need custom software or internal tools",
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ name: "About", href: "/about" }]}
        eyebrow="About me"
        title="Ahmad Naeem,"
        highlight="MERN Stack Web Developer"
      >
        I&apos;m a freelance web developer based in Rahim Yar Khan, Pakistan, building websites, online stores and
        custom software for clients around the world.
      </PageHero>

      {/* INTRODUCTION */}
      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-14 lg:flex-row lg:gap-20">
          <div className="w-full lg:w-3/5">
            <h2 className="mb-8 text-3xl font-black uppercase leading-[0.95] tracking-tighter md:text-5xl">
              Who I am
            </h2>
            <div className="space-y-6 text-base font-medium leading-relaxed text-black/70 md:text-lg">
              <p>
                I build websites and web applications with the MERN stack and Next.js, and online stores on Shopify,
                WordPress and WooCommerce. I work independently, which means you talk directly to the person
                building your project.
              </p>
              <p>
                My background is in web development and web design. The projects in my{" "}
                <Link href="/portfolio" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
                  portfolio
                </Link>{" "}
                range from business websites and online stores to full-stack web applications.
              </p>
              <p>
                I work remotely and communicate in English, so I can collaborate with clients in Pakistan and
                internationally. I care about clean code, clear communication and websites that are fast and easy
                to use.
              </p>
            </div>
          </div>
          <div className="w-full lg:w-2/5">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden bg-black/5">
              <Image
                src={assets.profile_img}
                alt="Portrait of Ahmad Naeem, MERN stack web developer"
                fill
                sizes="(min-width: 1024px) 30vw, 80vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="bg-[#F3F0E8] px-6 py-20 md:px-[10%] md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 border-b-2 border-black pb-6 text-3xl font-black uppercase tracking-tighter md:text-5xl">
            Technologies I work with
          </h2>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {technologies.map((t) => (
              <div key={t.group}>
                <h3 className="mb-4 text-[11px] font-black uppercase tracking-[0.25em] text-[#2F4B3A]">{t.group}</h3>
                <ul className="space-y-2">
                  {t.items.map((item) => (
                    <li key={item} className="text-sm font-bold text-black/80">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 text-sm font-medium text-black/60">
            See how these fit your project on the{" "}
            <Link href="/services" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
              services page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* APPROACH */}
      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 border-b-2 border-black pb-6 text-3xl font-black uppercase tracking-tighter md:text-5xl">
            How I work
          </h2>
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, i) => (
              <li key={step.title} className="border-l border-black/10 pl-6">
                <span className="text-[10px] font-black text-[#2F4B3A]">0{i + 1}</span>
                <h3 className="mb-3 mt-2 text-xl font-black">{step.title}</h3>
                <p className="text-sm font-medium leading-relaxed text-black/60">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHO I HELP */}
      <section className="bg-[#F3F0E8] px-6 py-20 md:px-[10%] md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-3xl font-black uppercase tracking-tighter md:text-5xl">
            Businesses I help
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {clients.map((c) => (
              <li key={c} className="border border-black/10 bg-white p-5 text-sm font-bold text-black/80">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand text="Have a website, store or software idea? Tell me what you need and I'll reply with questions and a quotation." />
    </main>
  );
}
