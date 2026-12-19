import { SITE } from "@/lib/seo";
import { serviceSlugs } from "@/lib/servicePages";
import { countrySlugs } from "@/lib/countryPages";
import { getPublishedPosts } from "@/lib/blogData";

// Only real, indexable URLs belong here. Add new pages as they are created.
export const revalidate = 3600;

export default async function sitemap() {
  const posts = await getPublishedPosts();
  return [
    { url: `${SITE.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/portfolio`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/contact`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE.url}/faq`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/remote-web-developer`, changeFrequency: "monthly", priority: 0.9 },
    ...serviceSlugs.map((slug) => ({ url: `${SITE.url}/${slug}`, changeFrequency: "monthly", priority: 0.8 })),
    ...countrySlugs.map((slug) => ({ url: `${SITE.url}/${slug}`, changeFrequency: "monthly", priority: 0.7 })),
    { url: `${SITE.url}/blog`, changeFrequency: "weekly", priority: 0.7 },
    ...posts.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.updated, changeFrequency: "monthly", priority: 0.6 })),
  ];
}
