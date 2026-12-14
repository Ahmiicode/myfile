import Link from "next/link";

// Reusable card for the blog listing. Used once real posts exist (see lib/blog.js).
export default function BlogCard({ post }) {
  return (
    <article className="group flex h-full flex-col border border-black/10 bg-white p-6 transition-colors duration-300 hover:border-black md:p-8">
      <p className="mb-4 text-[10px] font-black uppercase tracking-[0.3em] text-[#D4AF37]">
        {post.category}
      </p>
      <h2 className="mb-3 text-2xl font-black leading-tight tracking-tight transition-colors group-hover:text-[#D4AF37]">
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <p className="mb-6 flex-grow text-sm font-medium leading-relaxed text-black/60">{post.excerpt}</p>
      <div className="flex items-center justify-between border-t border-black/10 pt-4 text-[10px] font-bold uppercase tracking-[0.15em] text-black/40">
        <time dateTime={post.date}>{post.date}</time>
        {post.readingTime && <span>{post.readingTime}</span>}
      </div>
    </article>
  );
}
