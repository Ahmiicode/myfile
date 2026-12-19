import HomeHero from "@/components/home/HomeHero";
import HomeAbout from "@/components/home/HomeAbout";
import HomeServices from "@/components/home/HomeServices";
import HomePricing from "@/components/home/HomePricing";
import HomeHighlights from "@/components/home/HomeHighlights";
import HomeWho from "@/components/home/HomeWho";
import HomeVideos from "@/components/home/HomeVideos";
import HomeWork from "@/components/home/HomeWork";
import HomeFaq from "@/components/home/HomeFaq";
import HomeContact from "@/components/home/HomeContact";
import { personJsonLd, websiteJsonLd, faqJsonLd } from "@/lib/seo";
import { homeFaqs } from "@/lib/faqs";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="bg-transparent min-h-screen">
      <HomeHero />
      <HomeAbout />
      <HomeServices />
      <HomePricing />
      <HomeWork />
      <HomeHighlights />
      <HomeVideos />
      <HomeWho />
      {/* Reviews section stays hidden until genuine client reviews are available (components/Reviews.jsx) */}
      <HomeFaq />
      <HomeContact />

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