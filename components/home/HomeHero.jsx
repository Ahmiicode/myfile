'use client';

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

// Homepage hero. The single H1 of the page lives here.
export default function HomeHero() {
  const reduce = useReducedMotion();
  const fade = (delay = 0) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: [0.25, 1, 0.5, 1] } };

  return (
    <section id="top" className="relative overflow-hidden bg-[#F8F6F1] px-6 pb-20 pt-16 md:px-12 md:pb-28 md:pt-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          <motion.p {...fade(0)} className="text-lg font-medium text-[#2F4B3A]">
            Hello, I&apos;m Ahmad.
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-3 text-5xl text-black sm:text-6xl xl:text-[3.75rem]"
          >
            I build products
            <br />
            that work,{" "}
            <em className="font-normal italic text-[#2F4B3A]">and grow your business.</em>
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-8 max-w-xl text-lg leading-relaxed text-black/70">
            MERN stack web developer building full-stack web apps, e-commerce stores and AI-powered tools for businesses
            worldwide, using Next.js, React, Shopify and WordPress.
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#work"
              className="border-b-2 border-black pb-0.5 text-lg font-semibold text-black transition-colors hover:border-[#2F4B3A] hover:text-[#2F4B3A]"
            >
              See what I&apos;ve been working on ↓
            </a>
            <Link
              href="/contact"
              className="rounded-full bg-[#2F4B3A] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#1F3A2D]"
            >
              Let&apos;s talk
            </Link>
          </motion.div>
        </div>

        {/* Portrait with a soft light effect */}
        <motion.div
          {...(reduce ? {} : { initial: { opacity: 0, scale: 0.97 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.9, delay: 0.2 } })}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          {/* soft glow behind the portrait */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[42%] h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,252,240,1)_0%,rgba(214,226,208,0.85)_45%,rgba(214,226,208,0)_72%)] blur-xl"
          />
          {!reduce && (
            <motion.div
              aria-hidden="true"
              className="absolute left-1/2 top-[30%] h-40 w-40 -translate-x-1/2 rounded-full bg-white/70 blur-3xl"
              animate={{ opacity: [0.35, 0.8, 0.35], scale: [1, 1.15, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
          <Image
            src="/ahmad-cutout.webp"
            alt="Ahmad Naeem, MERN stack web developer"
            width={760}
            height={960}
            priority
            sizes="(min-width: 1024px) 340px, (min-width: 432px) 384px, 90vw"
            className="relative z-10 h-auto w-full drop-shadow-[0_18px_30px_rgba(31,58,45,0.18)] [mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
