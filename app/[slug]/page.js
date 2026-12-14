import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import CountryPage from "@/components/CountryPage";
import { countryPages, countrySlugs } from "@/lib/countryPages";
import { servicePages, serviceSlugs } from "@/lib/servicePages";
import { pageMeta } from "@/lib/seo";

// Only the slugs below exist; anything else returns the custom 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return [...serviceSlugs, ...countrySlugs].map((slug) => ({ slug }));
}

function getPage(slug) {
  if (servicePages[slug]) return { type: "service", page: servicePages[slug] };
  if (countryPages[slug]) return { type: "country", page: countryPages[slug] };
  return null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = getPage(slug);
  if (!found) return {};
  return pageMeta({
    title: found.page.metaTitle,
    description: found.page.metaDescription,
    path: `/${slug}`,
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const found = getPage(slug);
  if (!found) notFound();
  return found.type === "service" ? (
    <ServicePage slug={slug} page={found.page} />
  ) : (
    <CountryPage slug={slug} page={found.page} />
  );
}
