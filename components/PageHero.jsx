import Breadcrumbs from "@/components/Breadcrumbs";

// Shared hero for inner pages. Renders the page's single H1.
export default function PageHero({ crumbs, eyebrow, title, highlight, children }) {
  return (
    <section className="relative w-full overflow-hidden border-b border-black/15 bg-[#F3F0E8] px-6 pb-14 pt-12 md:px-[10%] md:pb-20 md:pt-16 selection:bg-[#2F4B3A] selection:text-white">
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <Breadcrumbs items={crumbs} />
        {eyebrow && (
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#2F4B3A]">{eyebrow}</p>
        )}
        <h1 className="text-4xl text-black sm:text-5xl lg:text-6xl">
          {title}
          {highlight && (
            <>
              {" "}
              <span className="text-transparent" style={{ WebkitTextStroke: "2px black" }}>
                {highlight}
              </span>
            </>
          )}
        </h1>
        {children && (
          <p className="mt-8 max-w-2xl border-l-2 border-[#2F4B3A] pl-4 text-base font-medium leading-relaxed text-black/70 md:text-lg">
            {children}
          </p>
        )}
      </div>
    </section>
  );
}
