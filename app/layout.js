import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/seo";
import SiteChrome from "@/components/SiteChrome";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.brand}`,
  },
  description: SITE.description,
  applicationName: SITE.brand,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.brand,
    title: SITE.title,
    description: SITE.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "TQEuVEvMlw2cxImgtF_ePMd8Y_KsExTgVIpvDiHwNTY",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${serif.variable} font-sans antialiased leading-8 overflow-x-hidden text-black relative bg-[#F8F6F1]`}>
        
        {/* MAIN CONTENT */}
        <div className="relative z-10">
          {/* Navbar/Footer/WhatsApp live in SiteChrome; the homepage uses its own header and floating nav */}
          <SiteChrome>{children}</SiteChrome>
        </div>

      </body>
    </html>
  );
}