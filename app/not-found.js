import Link from "next/link";

export const metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#FAFAFA] px-6 text-black">
      <div className="max-w-xl text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#D4AF37] mb-4">
          Error 404
        </p>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9]">
          Page not <span className="text-transparent" style={{ WebkitTextStroke: "2px black" }}>found.</span>
        </h1>
        <p className="mt-6 text-base font-medium text-black/60">
          This page doesn&apos;t exist or has been moved. Head back to the homepage to see my work and get in touch.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="bg-black px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-[#D4AF37] hover:text-black"
          >
            Back to Home
          </Link>
          <Link
            href="/#contact"
            className="border border-black px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all hover:bg-black hover:text-white"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </main>
  );
}
