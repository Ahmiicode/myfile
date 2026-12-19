import Link from "next/link";
import CoverImage from "@/components/CoverImage";

// Reusable card for the blog listing. Used once real posts exist (published from /admin07).
export default function BlogCard({ post }) {
  return (
    <article className="group relative flex h-full cursor-pointer flex-col border border-black/10 bg-white p-6 transition-colors duration-300 hover:border-black md:p-8">
      {post.image && (
        <div className="relative mb-5 aspect-video overflow-hidden bg-black/5">
          <CoverImage src={post.image} alt={post.imageAlt} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw" />
        </div>
      )}
      <p className="mb-4 text-[10px] font-black uppercase tracking-[0.3em] text-[#2F4B3A]">
        {post.category}
      </p>
      <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight transition-colors group-hover:text-[#2F4B3A]">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link>
      </h2>
      <p className="mb-6 flex-grow text-sm font-medium leading-relaxed text-black/60">{post.excerpt}</p>
      <div className="flex items-center justify-between border-t border-black/10 pt-4 text-[10px] font-bold uppercase tracking-[0.15em] text-black/40">
        <time dateTime={post.date}>{post.date}</time>
        {post.readingTime && <span>{post.readingTime}</span>}
      </div>
    </article>
  );
}
