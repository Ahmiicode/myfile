import { FolderCode } from "lucide-react";
import { SITE } from "@/lib/seo";

// Compact top header for the homepage: wordmark, availability, portfolio label.
export default function HomeHeader() {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-5 pt-6 md:px-10 md:pt-8">
      <div className="flex items-center gap-3">
        <a
          href="#top"
          aria-label={`${SITE.brand} – home`}
          className="flex items-center rounded-2xl border-2 border-black bg-black px-5 py-2.5 text-lg font-black uppercase tracking-tighter text-white shadow-[4px_4px_0_#D4AF37] transition-transform hover:-translate-y-0.5"
        >
          Builds<span className="text-[#D4AF37]">ByAhmad</span>
        </a>
        <span className="hidden items-center gap-2 rounded-full border-2 border-black bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-black sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4AF37] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4AF37]" />
          </span>
          Available
        </span>
      </div>

      <div className="hidden items-center gap-3 rounded-2xl border-2 border-black bg-white px-4 py-2 shadow-[4px_4px_0_#D4AF37] md:flex">
        <FolderCode className="h-6 w-6 text-[#D4AF37]" aria-hidden="true" />
        <span className="h-8 w-px bg-black" aria-hidden="true" />
        <div className="leading-tight">
          <p className="text-sm font-black text-black">ahmad.portfolio</p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-black/50">
            Independent Developer / {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </header>
  );
}
