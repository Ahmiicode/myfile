import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import RichText from "@/components/RichText";
import { posts, getPost } from "@/lib/blog";
import { SITE, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMeta({ title: post.metaTitle, description: post.excerpt, path: `/blog/${post.slug}` });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    image: `${SITE.url}/opengraph-image`,
    author: { "@type": "Person", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Person", name: SITE.name, url: SITE.url },
  };

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main>
      <PageHero
        crumbs={[{ name: "Blog", href: "/blog" }, { name: post.title, href: `/blog/${post.slug}` }]}
        eyebrow={post.category}
        title={post.title}
      >
        By {SITE.name} · <time dateTime={post.date}>{post.date}</time> · {post.readingTime}
      </PageHero>

      <article className="bg-white px-6 py-16 md:px-[10%] md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 border-2 border-black bg-[#FAFAFA] p-6 shadow-[6px_6px_0_#D4AF37]">
            <h2 className="mb-3 text-xs font-black uppercase tracking-[0.3em]">Key takeaways</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm font-medium leading-relaxed text-black/75">
              {post.takeaways.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          {post.sections.map((s) => (
            <section key={s.heading} className="mb-10">
              <h2 className="mb-4 text-2xl font-black tracking-tight md:text-3xl">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="mb-4 text-base font-medium leading-relaxed text-black/70">
                  <RichText text={p} />
                </p>
              ))}
              {s.list && (
                <ul className="list-disc space-y-2 pl-5 text-base font-medium leading-relaxed text-black/70">
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-black/10 bg-[#FAFAFA] px-6 py-16 md:px-[10%]">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-xl font-black uppercase tracking-tight">More articles</h2>
            <ul className="space-y-3">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="font-bold underline decoration-[#D4AF37] decoration-2 underline-offset-4">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
