import Link from "next/link";

// Shared wrapper for the minimal homepage sections.
export function Section({ id, title, intro, children, tone = "base" }) {
  return (
    <section
      id={id}
      className={`${tone === "alt" ? "bg-[#F3F0E8]" : "bg-[#F8F6F1]"} border-t border-black/10 px-6 py-16 md:px-12 md:py-24`}
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="text-3xl text-black md:text-5xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-black/65 md:text-lg">{intro}</p>}
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}

export function TextLink({ href, children }) {
  return (
    <Link
      href={href}
      className="inline-block border-b-2 border-black pb-0.5 text-base font-semibold text-black transition-colors hover:border-[#2F4B3A] hover:text-[#2F4B3A]"
    >
      {children}
    </Link>
  );
}
