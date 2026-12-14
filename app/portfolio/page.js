import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Work from "@/components/Work";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Web Development Portfolio & Projects",
  description:
    "Browse websites, online stores and web applications built by Ahmad Naeem with Next.js, React, Shopify, WordPress and the MERN stack.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ name: "Portfolio", href: "/portfolio" }]}
        eyebrow="Selected work"
        title="Websites, stores &"
        highlight="web apps"
      >
        A selection of projects I&apos;ve built. Click any project to see more details and visit the live site. Need
        something similar? See my{" "}
        <Link href="/services" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
          services
        </Link>
        .
      </PageHero>

      <Work showHeading={false} />

      <CtaBand />
    </main>
  );
}
