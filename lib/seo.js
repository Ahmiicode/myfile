// Single source of truth for SEO identity. Keep this in sync with the live site.
export const SITE = {
  url: "https://www.buildsbyahmad.online",
  brand: "Builds By Ahmad",
  name: "Ahmad Naeem",
  jobTitle: "MERN Stack Web Developer",
  email: "ahmednaeem0710@gmail.com",
  title: "Ahmad Naeem | MERN Stack Web Developer – Builds By Ahmad",
  description:
    "Ahmad Naeem is a freelance web developer specializing in Next.js, React, Shopify, WordPress, WooCommerce, and custom business software development.",
  locality: "Rahim Yar Khan",
  country: "PK",
  sameAs: [
    "https://github.com/Ahmiicode",
    "https://www.linkedin.com/in/ahmad-naeem-b94151326/",
  ],
};

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE.url}/#person`,
  name: SITE.name,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: SITE.jobTitle,
  description: SITE.description,
  image: `${SITE.url}/opengraph-image`,
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.locality,
    addressCountry: SITE.country,
  },
  knowsAbout: [
    "MERN Stack Development",
    "Next.js",
    "React",
    "Shopify",
    "WordPress",
    "WooCommerce",
    "Custom Software Development",
  ],
  sameAs: SITE.sameAs,
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: SITE.brand,
  url: SITE.url,
  description: SITE.description,
  inLanguage: "en",
  publisher: { "@id": `${SITE.url}/#person` },
};

// Builds complete per-page metadata (canonical, Open Graph, Twitter).
// The root title template appends " | Builds By Ahmad" to `title`.
export function pageMeta({ title, description, path, noindex = false }) {
  const fullTitle = `${title} | ${SITE.brand}`;
  // Page-level openGraph/twitter replace the root file-based image, so repeat it here.
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${SITE.name} – ${SITE.jobTitle} | ${SITE.brand}`,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: `${SITE.url}${path}`,
      siteName: SITE.brand,
      title: fullTitle,
      description,
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function faqJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function serviceJsonLd({ name, serviceType, description, path, areaServed }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${SITE.url}${path}`,
    provider: { "@type": "Person", name: SITE.name, url: SITE.url },
    areaServed: areaServed || [
      { "@type": "Place", name: "Worldwide" },
    ],
  };
}
