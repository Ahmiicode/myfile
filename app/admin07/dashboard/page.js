import Link from "next/link";
import { redirect } from "next/navigation";
import DeleteButton from "@/components/admin/DeleteButton";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import BlogPost from "@/models/BlogPost";
import SignOutButton from "./SignOutButton";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  if (!(await getAdminSession())) redirect("/admin07/login");
  await connectDB();
  const posts = await BlogPost.find({}, "title slug status publishedAt updatedAt").sort({ updatedAt: -1 }).lean();

  return (
    <main className="mx-auto max-w-4xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl">Blog posts ({posts.length})</h1>
        <div className="flex gap-3">
          <Link href="/admin07/posts/new" className="rounded-full bg-[#2F4B3A] px-6 py-2 font-semibold text-white">New Post</Link>
          <SignOutButton />
        </div>
      </div>
      <ul className="divide-y divide-black/10 rounded-lg border border-black/10 bg-white">
        {posts.map((p) => (
          <li key={String(p._id)} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <div>
              <p className="font-semibold">{p.title}</p>
              <p className="text-sm text-black/55">
                <span className={p.status === "published" ? "text-[#2F4B3A]" : "text-amber-700"}>{p.status}</span>
                {" · "}
                {new Date(p.publishedAt || p.updatedAt).toISOString().slice(0, 10)}
              </p>
            </div>
            <div className="flex items-center gap-4">
              {p.status === "published" && <Link href={`/blog/${p.slug}`} target="_blank" className="text-sm font-semibold underline">View</Link>}
              <Link href={`/admin07/posts/${p._id}/edit`} className="text-sm font-semibold underline">Edit</Link>
              <DeleteButton id={String(p._id)} title={p.title} />
            </div>
          </li>
        ))}
        {posts.length === 0 && <li className="px-5 py-6 text-black/55">No posts yet.</li>}
      </ul>
    </main>
  );
}
