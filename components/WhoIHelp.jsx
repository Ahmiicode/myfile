import Link from "next/link";

const audiences = [
  "Small & medium businesses",
  "Business owners & entrepreneurs",
  "Startup founders",
  "E-commerce brands",
  "Companies needing custom software",
];

// Short homepage strip: who I work with.
export default function WhoIHelp() {
  return (
    <section className="relative w-full border-y-2 border-black bg-[#F8F6F1] px-6 py-16 text-black md:px-[10%] md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-md">
          <p className="mb-4 text-[10px] font-black uppercase tracking-[0.4em] text-[#2F4B3A]">Who I work with</p>
          <h2 className="text-3xl font-black uppercase leading-[0.95] tracking-tighter md:text-4xl">
            Websites and software for growing businesses
          </h2>
          <Link
            href="/about"
            className="mt-6 inline-block text-[11px] font-black uppercase tracking-widest underline decoration-[#2F4B3A] decoration-2 underline-offset-4 transition-colors hover:text-[#2F4B3A]"
          >
            More about me
          </Link>
          <Link
            href="/remote-web-developer"
            className="mt-6 ml-6 inline-block text-[11px] font-black uppercase tracking-widest underline decoration-[#2F4B3A] decoration-2 underline-offset-4 transition-colors hover:text-[#2F4B3A]"
          >
            Hire remotely
          </Link>
        </div>
        <ul className="flex flex-wrap gap-3 lg:max-w-xl">
          {audiences.map((a) => (
            <li key={a} className="border border-black/20 px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-black/70">
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
