import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import { SITE, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact a Freelance Web Developer",
  description:
    "Get in touch with Ahmad Naeem to discuss your website, online store or custom software project. Send a message by email or WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ name: "Contact", href: "/contact" }]}
        eyebrow="Get in touch"
        title="Let's discuss"
        highlight="your project"
      >
        Tell me what you want to build and I&apos;ll get back to you with questions and a quotation.
      </PageHero>

      <section className="bg-[#F8F6F1] px-6 pt-16 md:px-[10%] md:pt-20">
        <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
          <a
            href={`mailto:${SITE.email}`}
            className="border border-black/10 bg-[#F3F0E8] p-6 transition-colors hover:border-black"
          >
            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.25em] text-[#2F4B3A]">Email</p>
            <p className="break-all text-sm font-bold">{SITE.email}</p>
          </a>
          <a
            href="https://wa.me/923273217355"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-black/10 bg-[#F3F0E8] p-6 transition-colors hover:border-black"
          >
            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.25em] text-[#2F4B3A]">WhatsApp</p>
            <p className="text-sm font-bold">+92 327 3217355</p>
            <p className="mt-1 text-xs font-medium text-black/50">Call or chat on WhatsApp</p>
          </a>
          <div className="border border-black/10 bg-[#F3F0E8] p-6">
            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.25em] text-[#2F4B3A]">Location</p>
            <p className="text-sm font-bold">Rahim Yar Khan, Pakistan</p>
            <p className="mt-1 text-xs font-medium text-black/50">Working remotely with clients worldwide</p>
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
