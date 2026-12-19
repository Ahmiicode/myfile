import Link from "next/link";
import PageHero from "@/components/PageHero";
import BlogCard from "@/components/BlogCard";
import CtaBand from "@/components/CtaBand";
import { getPublishedPosts } from "@/lib/blogData";
import { pageMeta } from "@/lib/seo";

// Statically served; rebuilt at most hourly, and immediately after a change in the admin.
export const revalidate = 3600;

export const metadata = pageMeta({
  title: "Web Development Blog",
  description:
    "Practical articles on web development, Next.js, Shopify, WordPress and custom software for business owners, by Ahmad Naeem.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  return (
    <main>
      <PageHero
        crumbs={[{ name: "Blog", href: "/blog" }]}
        eyebrow="Insights"
        title="Web development"
        highlight="blog"
      >
        Practical guides on websites, online stores and custom software for business owners.
      </PageHero>

      <section className="bg-[#F8F6F1] px-6 py-20 md:px-[10%] md:py-28">
        <div className="mx-auto max-w-7xl">
          {posts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-xl border border-black/10 bg-[#F3F0E8] p-10 text-center">
              <h2 className="mb-4 text-2xl font-black uppercase tracking-tight">Articles are on the way</h2>
              <p className="mb-8 text-sm font-medium leading-relaxed text-black/60">
                I&apos;m preparing the first articles. In the meantime, you can browse my{" "}
                <Link href="/portfolio" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
                  portfolio
                </Link>{" "}
                or read the{" "}
                <Link href="/faq" className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4">
                  FAQs
                </Link>
                .
              </p>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
