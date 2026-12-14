import Link from "next/link";
import { ArrowUpRight, Globe2, Layers, ListChecks } from "lucide-react";

const audiences = [
  "Small & medium businesses",
  "Business owners & entrepreneurs",
  "Startup founders",
  "E-commerce brands",
  "Companies needing custom software",
];

const cards = [
  { Icon: Globe2, title: "Remote, worldwide", text: "I work remotely with businesses in any country, in English." },
  { Icon: Layers, title: "Full-stack toolkit", text: "MERN stack, Next.js, React, Shopify, WordPress and WooCommerce." },
  { Icon: ListChecks, title: "Clear process", text: "Understand, plan, build with check-ins, then launch and support." },
];

export default function HomeAbout() {
  return (
    <section id="about" className="relative scroll-mt-8 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto w-full max-w-7xl">
        <p className="mb-5 inline-flex rounded-full border border-white/10 bg-[#18181B] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#C4B5FD]">
          About me
        </p>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="text-4xl font-bold leading-[1.05] tracking-tighter text-[#F4F4F5] sm:text-5xl lg:text-6xl">
              Websites and software built to{" "}
              <span className="rounded-2xl bg-[#8B5CF6]/20 px-2 text-[#C4B5FD]">work for your business.</span>
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-[#A1A1AA]">
              <p>
                I&apos;m Ahmad Naeem, a freelance web developer. I build business websites, online stores and custom
                web applications, and I work directly with you from the first conversation to launch.
              </p>
              <p>
                My focus is clean code, clear communication and websites that are fast and easy to use, whether
                that&apos;s a Next.js site, a Shopify store or a custom MERN application.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-bold">
              <Link href="/about" className="inline-flex items-center gap-1.5 text-[#C4B5FD] underline decoration-[#8B5CF6] decoration-2 underline-offset-4 hover:text-white">
                More about me <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/remote-web-developer" className="inline-flex items-center gap-1.5 text-[#C4B5FD] underline decoration-[#8B5CF6] decoration-2 underline-offset-4 hover:text-white">
                Hire a remote developer <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {cards.map(({ Icon, title, text }) => (
              <div
                key={title}
                className="group flex gap-4 rounded-3xl border border-white/10 bg-[#18181B] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/60 hover:shadow-[0_0_40px_-12px_#8B5CF6]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#8B5CF6]/15 text-[#C4B5FD]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[#F4F4F5]">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA]">{text}</p>
                </div>
              </div>
            ))}
            <div className="rounded-3xl border border-white/10 bg-[#18181B] p-5">
              <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-[#A1A1AA]">Who I work with</h3>
              <ul className="flex flex-wrap gap-2">
                {audiences.map((a) => (
                  <li key={a} className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-[#F4F4F5]">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
