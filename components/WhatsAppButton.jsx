'use client'

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/923273217355";

// Bottom-right WhatsApp button with soft pulsing rings and a "Need any help?" bubble.
const WhatsAppButton = ({ className = "bottom-6 right-6" }) => {
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => setBubble(true), 2500);
    const hide = setTimeout(() => setBubble(false), 12000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  return (
    <div className={`fixed ${className} z-50 flex items-center gap-3`}>
      <AnimatePresence>
        {bubble && (
          <motion.div
            initial={{ opacity: 0, x: 12, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.25 }}
            className="relative rounded-2xl border border-black/10 bg-white py-2.5 pl-4 pr-9 text-sm font-medium text-black shadow-lg"
          >
            Need any help?
            <button
              type="button"
              aria-label="Close"
              onClick={() => setBubble(false)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-black/40 hover:text-black"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Ahmad Naeem on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        onMouseEnter={() => setBubble(true)}
        className="relative block h-14 w-14"
      >
        {/* waves rippling outward */}
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#25D366]/50 motion-safe:animate-ping" />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/40 motion-safe:animate-ping"
          style={{ animationDelay: "0.9s" }}
        />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/40 transition-colors hover:bg-[#1DA851]">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt=""
            width={28}
            height={28}
          />
        </span>
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
