import Link from "next/link";
import { SITE } from "@/lib/seo";

export default function CtaBand({
  title = "Let's work together",
  text = "Tell me about your project and I'll get back to you with questions and a quotation.",
}) {
  return (
    <section className="relative w-full overflow-hidden bg-[#1F3A2D] px-6 py-20 text-white md:px-[10%] md:py-28">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-10 md:flex-row md:items-end">
        <div className="max-w-xl">
          <p className="mb-4 text-[10px] font-black uppercase tracking-[0.4em] text-[#C9D8C5]">
            Start a project
          </p>
          <h2 className="text-3xl font-black uppercase leading-[0.95] tracking-tighter md:text-5xl">
            {title}
          </h2>
          <p className="mt-6 text-sm font-medium leading-relaxed text-white/60 md:text-base">{text}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-[#F8F6F1] px-8 py-4 text-sm font-semibold text-[#1F3A2D] transition-colors hover:bg-white"
          >
            Contact me
          </Link>
          <a
            href={`mailto:${SITE.email}`}
            className="border border-white/30 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:border-[#D4AF37] hover:text-[#C9D8C5]"
          >
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}
