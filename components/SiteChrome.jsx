import PublicOnly from "@/components/PublicOnly";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

// Shared page chrome: header on top of every page, footer and WhatsApp button below.
export default function SiteChrome({ children }) {
  return (
    <>
      <PublicOnly><SiteHeader /></PublicOnly>
      {children}
      <PublicOnly>
        <Footer />
        <WhatsAppButton />
      </PublicOnly>
    </>
  );
}
