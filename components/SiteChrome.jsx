'use client';

import Footer from "@/components/Footer";
import FloatingNav from "@/components/home/FloatingNav";
import WhatsAppButton from "@/components/WhatsAppButton";

// Shared page chrome: footer, bottom floating navigation and WhatsApp button on every page.
export default function SiteChrome({ children }) {
  return (
    <>
      {children}
      <div className="bg-[#050505] pb-20">
        <Footer />
      </div>
      <FloatingNav />
      <WhatsAppButton className="bottom-24 left-4 md:bottom-6 md:left-6" />
    </>
  );
}
