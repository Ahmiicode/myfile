'use client';

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Code2, ShoppingBag } from "lucide-react";
import { assets } from "@/assets/assets";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 1, 0.5, 1] },
});

function Sparkle({ className = "", fill = "#FFFFFF" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 2c1.6 12.5 9.5 20.4 22 22-12.5 1.6-20.4 9.5-22 22-1.6-12.5-9.5-20.4-22-22C14.5 22.4 22.4 14.5 24 2z" fill={fill} stroke="#000" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

function Burst({ className = "" }) {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const a = (i * Math.PI) / 8;
    const r = i % 2 === 0 ? 46 : 36;
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon points={pts} fill="#D4AF37" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
      <path d="M50 30l4 16 16 4-16 4-4 16-4-16-16-4 16-4z" fill="#000" />
    </svg>
  );
}

export default function HomeHero() {
  const reduce = useReducedMotion();
  const float = (dist, dur) =>
    reduce ? {} : { animate: { y: [0, -dist, 0] }, transition: { duration: dur, repeat: Infinity, ease: "easeInOut" } };

  return (
    <section id="top" className="relative scroll-mt-0 overflow-hidden bg-[#FAFAFA] px-5 pb-20 pt-12 md:px-10 md:pb-28 md:pt-16">
      {/* background: dot grid + soft purple glows */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#00000014_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-[#D4AF37]/15 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#D4AF37]/10 blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* LEFT */}
        <div>
          <motion.p
            {...fadeUp(0)}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border-2 border-black bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-black"
          >
            <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
            Available for Projects
          </motion.p>

          <motion.h1 {...fadeUp(0.1)} className="text-black">
            <span className="block text-6xl font-black leading-[0.95] tracking-tighter sm:text-7xl lg:text-[5.5rem]">
              Hey, I&apos;m
              <br />
              Ahmad.
            </span>
            <span className="mt-6 inline-block -rotate-1 rounded-3xl border-2 border-black bg-[#D4AF37] px-5 py-3 text-3xl font-black leading-tight tracking-tight text-black shadow-[6px_6px_0_#000] sm:px-7 sm:text-5xl">
              MERN Stack Developer
            </span>
          </motion.h1>

          <motion.p {...fadeUp(0.25)} className="mt-9 max-w-xl text-lg font-medium leading-relaxed text-black/70">
            I build modern websites, ecommerce experiences and custom business applications for businesses worldwide,
            using Next.js, React, Shopify and WordPress.
          </motion.p>

          <motion.div {...fadeUp(0.35)} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-2xl border-2 border-black bg-black px-7 py-4 text-base font-bold text-white shadow-[5px_5px_0_#D4AF37] transition-all hover:-translate-y-1"
            >
              Explore My Work
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37] text-black transition-transform group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-2xl border-2 border-black bg-white px-7 py-4 text-base font-bold text-black transition-all hover:-translate-y-1 hover:bg-[#D4AF37]"
            >
              Let&apos;s Talk
            </a>
          </motion.div>
        </div>

        {/* RIGHT: visual composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-lg"
        >
          {/* offset purple plate */}
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-[2.5rem] bg-[#D4AF37]" aria-hidden="true" />
          {/* photo arch */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] border-[3px] border-black bg-black">
            <Image
              src={assets.profile_img}
              alt="Ahmad Naeem, MERN stack web developer"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover object-top grayscale-[0.3] transition-all duration-700 hover:grayscale-0"
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-transparent" aria-hidden="true" />
          </div>

          {/* decorative shapes */}
          <motion.div {...float(10, 5)} className="absolute -left-6 top-10 h-16 w-16 sm:-left-10 sm:h-20 sm:w-20" aria-hidden="true">
            <Burst className="h-full w-full" />
          </motion.div>
          <motion.div {...float(8, 4)} className="absolute -right-3 top-2 h-14 w-14 sm:-right-8 sm:h-16 sm:w-16" aria-hidden="true">
            <Sparkle className="h-full w-full" />
          </motion.div>
          <svg className="absolute -bottom-6 -left-8 hidden h-28 w-28 text-black sm:block" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" />
          </svg>
          <svg className="absolute -right-10 top-1/2 hidden h-16 w-24 text-black sm:block" viewBox="0 0 96 64" fill="none" aria-hidden="true">
            <path d="M4 40c10-24 18 24 28 0s18 24 28 0 18 24 32 0" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>

          {/* floating chips */}
          <motion.div
            {...float(6, 4.5)}
            className="absolute -left-2 bottom-24 flex items-center gap-2 rounded-2xl border-2 border-black bg-white px-3.5 py-2 text-sm font-bold text-black shadow-[3px_3px_0_#D4AF37] sm:-left-8"
            aria-hidden="true"
          >
            <Code2 className="h-4 w-4 text-[#D4AF37]" /> Next.js
          </motion.div>
          <motion.div
            {...float(7, 5.5)}
            className="absolute -right-2 bottom-40 flex items-center gap-2 rounded-2xl border-2 border-black bg-white px-3.5 py-2 text-sm font-bold text-black shadow-[3px_3px_0_#D4AF37] sm:-right-8"
            aria-hidden="true"
          >
            <ShoppingBag className="h-4 w-4 text-[#D4AF37]" /> Shopify
          </motion.div>

          {/* name label */}
          <div className="absolute inset-x-4 -bottom-5 flex items-center justify-between gap-3 rounded-2xl border-2 border-black bg-white px-4 py-3 shadow-[4px_4px_0_#D4AF37]">
            <span className="text-sm font-black uppercase tracking-wider text-black">Ahmad Naeem</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-black/60">Building digital experiences</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
