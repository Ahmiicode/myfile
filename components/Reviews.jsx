'use client';

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

import { workData } from "@/assets/assets";

// TODO: These comments are casual draft copy based on each project, not real quotes.
// Replace them with real client feedback before going live.
const reviews = [
  {
    project: "D.Maxx Global Export — Export & Import Website",
    rating: 5,
    text: "Honestly didn't expect it to look this good. Buyers can find our products and send a quote request in a couple of clicks.",
  },
  {
    project: "Gulf Prime Ride — Private Chauffeur Booking",
    rating: 5,
    text: "Booking steps are super simple, our customers get it right away. The WhatsApp button alone brought us more inquiries.",
  },
  {
    project: "Trading Sides — Trading Services Website",
    rating: 5,
    text: "Love the dark and gold look, it feels like our brand. People keep telling us the site looks legit.",
  },
  {
    project: "Nevora Labs — Web Engineering & Automation Agency",
    rating: 5,
    text: "Clean, fast, and it explains what we do without a wall of text. Got it done quicker than I thought.",
  },
  {
    project: "Dressica E-commerce",
    rating: 5,
    text: "Store feels smooth on mobile and checkout is easy. Sales picked up after we switched to the new design.",
  },
  {
    project: "American Fusion Store",
    rating: 5,
    text: "Products load fast and look sharp. Easy to manage on our end too, no headaches.",
  },
  {
    project: "Natuvexa Wellness",
    rating: 4,
    text: "Nice clean layout that suits a wellness brand. Pages load quick and he fixed the small tweaks we asked for.",
  },
  {
    project: "Saawarna Store",
    rating: 5,
    text: "The store looks elegant and customers find stuff easily. Good communication all the way through.",
  },
];

const Reviews = () => {
  return (
    <section
      id="reviews"
      className="relative w-full bg-[#F8F6F1] px-6 md:px-[10%] py-20 md:py-28 text-black overflow-hidden"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="border-b-2 border-black pb-8 mb-10 md:mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-black uppercase tracking-[0.4em] text-[#2F4B3A] mb-4"
          >
            Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9] uppercase"
          >
            Client{" "}
            <span className="text-transparent" style={{ WebkitTextStroke: "2px black" }}>
              Reviews.
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col border border-black/10 bg-[#F3F0E8] p-6 md:p-8 transition-colors duration-300 hover:border-black"
            >
              <Quote className="w-6 h-6 text-[#2F4B3A] mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-[#2F4B3A] text-[#2F4B3A]" />
                ))}
              </div>
              <p className="text-sm font-medium leading-relaxed text-black/70 mb-6 flex-grow">
                “{r.text}”
              </p>
              <div className="border-t border-black/10 pt-4">
                <p className="text-sm font-black uppercase tracking-wide">{r.project}</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#2F4B3A] mt-1">
                  {workData.find((w) => w.title === r.project)?.category}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
