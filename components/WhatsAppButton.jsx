'use client'

import Image from "next/image";
import { motion } from "framer-motion";

const WhatsAppButton = ({ className = "bottom-6 left-6" }) => {
  return (
    <motion.a
      href="https://wa.me/923273217355"  // 👈 apna number yahan change karo
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ahmad Naeem on WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      className={`fixed ${className} z-50`}
    >
      <div className="w-14 h-14 rounded-full bg-green-500 shadow-lg shadow-green-500/40 flex items-center justify-center hover:bg-green-600 transition">
        
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt=""
          width={28}
          height={28}
        />

      </div>
    </motion.a>
  );
};

export default WhatsAppButton;