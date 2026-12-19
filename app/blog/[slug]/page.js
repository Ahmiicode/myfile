import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import CoverImage from "@/components/CoverImage";
import Markdown from "@/components/Markdown";
import { getPublishedPost, getPublishedPosts } from "@/lib/blogData";
import { SITE, pageMeta, faqJsonLd } from "@/lib/seo";

// Statically served; rebuilt at most hourly, and immediately after a change in the admin.
export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getPublishedPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return {};
  return pageMeta({ title: post.metaTitle, description: post.metaDescription, path: `/blog/${post.slug}` });
}

// Keeps "</script>" in post text from ending the JSON-LD tag early.
const json = (data) => JSON.stringify(data).replace(/</g, "\\u003c");

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated,
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    image: post.image.startsWith("http") ? post.image : `${SITE.url}${post.image || "/opengraph-image"}`,
    author: { "@type": "Person", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Person", name: SITE.name, url: SITE.url },
  };

  const more = (await getPublishedPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main>
      <PageHero
        crumbs={[{ name: "Blog", href: "/blog" }, { name: post.title, href: `/blog/${post.slug}` }]}
        eyebrow={post.category}
        title={post.title}
      >
        By {SITE.name} · <time dateTime={post.date}>{post.date}</time> · {post.readingTime}
      </PageHero>

      <article className="bg-[#F8F6F1] px-6 py-16 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-3xl">
          {post.image && (
            <div className="relative mb-10 aspect-video overflow-hidden rounded-2xl bg-black/5">
              <CoverImage src={post.image} alt={post.imageAlt} priority sizes="(min-width: 768px) 768px, 100vw" />
            </div>
          )}

          {post.takeaways.length > 0 && (
            <div className="mb-12 border border-black/20 bg-[#F3F0E8] p-6 shadow-sm">
              <h2 className="mb-3 text-xs font-black uppercase tracking-[0.3em]">Key takeaways</h2>
              <ul className="list-disc space-y-2 pl-5 text-sm font-medium leading-relaxed text-black/75">
                {post.takeaways.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mb-10">
            <Markdown>{post.content}</Markdown>
          </div>

          {post.faqs.length > 0 && (
            <section className="mb-10">
              <h2 className="mb-4 text-2xl font-black tracking-tight md:text-3xl">Frequently asked questions</h2>
              {post.faqs.map((f) => (
                <div key={f.question} className="mb-6">
                  <h3 className="mb-2 text-lg font-bold">{f.question}</h3>
                  <p className="text-base font-medium leading-relaxed text-black/70">{f.answer}</p>
                </div>
              ))}
            </section>
          )}

          {post.sources.length > 0 && (
            <section className="border-t border-black/10 pt-6 text-sm text-black/60">
              <p className="mb-2 font-semibold">Price sources (checked {post.date})</p>
              <ul className="list-disc space-y-1 pl-5">
                {post.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="underline">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-black/10 bg-[#F3F0E8] px-6 py-16 md:px-[10%]">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-xl font-black uppercase tracking-tight">More articles</h2>
            <ul className="space-y-3">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="font-bold underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(jsonLd) }} />
      {post.faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(faqJsonLd(post.faqs)) }} />
      )}
    </main>
  );
}
