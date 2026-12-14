import HomeHeader from "@/components/home/HomeHeader";
import HomeHero from "@/components/home/HomeHero";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import FAQ from "@/components/CommonFaq";
import Contact from "@/components/Contact";
import WhoIHelp from "@/components/WhoIHelp";
import { personJsonLd, websiteJsonLd, faqJsonLd } from "@/lib/seo";
import { homeFaqs } from "@/lib/faqs";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="bg-transparent min-h-screen">
      <HomeHeader />
      <HomeHero />
      <About />
      <Services />
      <WhoIHelp />
      <Work limit={6} showFilters={false} />
      {/* Reviews section stays hidden until genuine client reviews are available (components/Reviews.jsx) */}
      <FAQ />
      <Contact />

      {/* Person + WebSite structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      {/* FAQPage structured data – generated from the same FAQs shown on the page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(homeFaqs)) }}
      />
    </main>
  );
}