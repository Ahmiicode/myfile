import Breadcrumbs from "@/components/Breadcrumbs";

// Shared hero for inner pages. Renders the page's single H1.
export default function PageHero({ crumbs, eyebrow, title, highlight, children }) {
  return (
    <section className="relative w-full overflow-hidden border-b-2 border-black bg-[#FAFAFA] px-6 pb-14 pt-36 md:px-[10%] md:pb-20 md:pt-44 selection:bg-[#D4AF37] selection:text-white">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <Breadcrumbs items={crumbs} />
        {eyebrow && (
          <p className="mb-5 text-[10px] font-black uppercase tracking-[0.4em] text-[#D4AF37]">
            {eyebrow}
          </p>
        )}
        <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-tighter text-black sm:text-6xl lg:text-7xl">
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
          <p className="mt-8 max-w-2xl border-l-2 border-[#D4AF37] pl-4 text-base font-medium leading-relaxed text-black/70 md:text-lg">
            {children}
          </p>
        )}
      </div>
    </section>
  );
}
