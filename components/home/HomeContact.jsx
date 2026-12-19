import Link from "next/link";
import { Section } from "@/components/home/Section";
import { SITE } from "@/lib/seo";

export default function HomeContact() {
  return (
    <Section
      id="contact"
      title="Let's work together"
      intro="Tell me about your project and I'll reply with questions and a quotation."
    >
      <p className="mb-6 text-lg text-black">
        Prefer to call or WhatsApp?{" "}
        <a href="tel:+923273217355" className="font-semibold underline decoration-[#2F4B3A] underline-offset-4">
          +92 327 3217355
        </a>
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Link
          href="/contact"
          className="rounded-full bg-[#2F4B3A] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#1F3A2D]"
        >
          Send a message
        </Link>
        <a
          href={`https://wa.me/923273217355`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-black/25 px-7 py-3 text-base font-semibold text-black transition-colors hover:border-black"
        >
          WhatsApp
        </a>
      </div>
      <p className="mt-6 text-base text-black/65">
        Or email{" "}
        <a href={`mailto:${SITE.email}`} className="font-semibold text-black underline decoration-[#2F4B3A] underline-offset-4">
          {SITE.email}
        </a>
      </p>
    </Section>
  );
}
