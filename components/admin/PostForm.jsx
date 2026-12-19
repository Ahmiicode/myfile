'use client';

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";
import { slugify } from "@/lib/slug";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

const field = "mt-1 w-full rounded-lg border border-black/20 bg-white px-4 py-2 text-base font-normal outline-none focus:border-[#2F4B3A]";
const label = "block text-sm font-semibold";

export default function PostForm({ post }) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: post?.title || "",
    slug: post?.slug || "",
    excerpt: post?.excerpt || "",
    content: post?.content || "",
    coverImageUrl: post?.coverImageUrl || "",
    imageAlt: post?.imageAlt || "",
    category: post?.category || "Web Development",
    metaTitle: post?.metaTitle || "",
    metaDescription: post?.metaDescription || "",
    targetKeyword: post?.targetKeyword || "",
    takeaways: (post?.takeaways || []).join("\n"),
    faqs: (post?.faqs || []).map((f) => `${f.question} | ${f.answer}`).join("\n"),
    sources: (post?.sources || []).map((s) => `${s.name} | ${s.url}`).join("\n"),
  });
  const [slugEdited, setSlugEdited] = useState(Boolean(post));
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const set = (name) => (e) => setForm((f) => ({ ...f, [name]: e.target.value }));

  function setTitle(e) {
    const title = e.target.value;
    setForm((f) => ({ ...f, title, slug: slugEdited ? f.slug : slugify(title) }));
  }

  async function upload(e) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    setBusy("Uploading image...");
    setError("");
    const body = new FormData();
    body.append("file", file);
    const response = await fetch("/api/admin07/upload", { method: "POST", body }).catch(() => null);
    const result = await response?.json().catch(() => null);
    if (result?.url) setForm((f) => ({ ...f, coverImageUrl: result.url }));
    else setError(result?.error || "Upload failed.");
    setBusy("");
    input.value = "";
  }

  async function save(status) {
    setBusy("Saving...");
    setError("");
    const response = await fetch(post ? `/api/admin07/posts/${post.id}` : "/api/admin07/posts", {
      method: post ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, status }),
    }).catch(() => null);
    const result = await response?.json().catch(() => null);
    if (response?.ok) {
      router.push("/admin07/dashboard");
      router.refresh();
      return;
    }
    setError(result?.error || "Could not save. Are you still signed in?");
    setBusy("");
  }

  return (
    <main className="mx-auto max-w-5xl space-y-5">
      <Link href="/admin07/dashboard" className="text-sm font-semibold underline">← Dashboard</Link>
      <h1 className="text-3xl">{post ? "Edit post" : "New post"}</h1>

      <label className={label}>
        Title
        <input value={form.title} onChange={setTitle} className={field} />
      </label>
      <label className={label}>
        Slug (URL: /blog/{form.slug || "..."})
        <input
          value={form.slug}
          onChange={(e) => {
            setSlugEdited(true);
            set("slug")(e);
          }}
          className={field}
        />
      </label>
      <label className={label}>
        Excerpt (short summary)
        <textarea rows="2" value={form.excerpt} onChange={set("excerpt")} className={field} />
      </label>

      <div className="rounded-lg border border-black/15 p-4">
        <label className={label}>
          Cover image URL
          <input value={form.coverImageUrl} onChange={set("coverImageUrl")} placeholder="https://..." className={field} />
        </label>
        <label className={`${label} mt-3`}>
          or upload a file (under 4 MB)
          <input type="file" accept="image/*" onChange={upload} className="mt-1 block text-sm font-normal" />
        </label>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {form.coverImageUrl && <img src={form.coverImageUrl} alt="Cover preview" className="mt-3 max-h-48 rounded-lg" />}
        <label className={`${label} mt-3`}>
          Image description (alt text)
          <input value={form.imageAlt} onChange={set("imageAlt")} className={field} />
        </label>
      </div>

      <div data-color-mode="light">
        <p className={label}>Content (Markdown: ## for headings, [text](/contact) for links)</p>
        <MDEditor value={form.content} onChange={(v) => setForm((f) => ({ ...f, content: v || "" }))} height={520} preview="live" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className={label}>Category<input value={form.category} onChange={set("category")} className={field} /></label>
        <label className={label}>Target keyword<input value={form.targetKeyword} onChange={set("targetKeyword")} className={field} /></label>
        <label className={label}>SEO title (optional)<input value={form.metaTitle} onChange={set("metaTitle")} className={field} /></label>
        <label className={label}>Meta description<input value={form.metaDescription} onChange={set("metaDescription")} className={field} /></label>
      </div>

      <label className={label}>
        Key takeaways (optional, one per line)
        <textarea rows="3" value={form.takeaways} onChange={set("takeaways")} className={field} />
      </label>
      <label className={label}>
        FAQs (optional, one per line: Question | Answer)
        <textarea rows="3" value={form.faqs} onChange={set("faqs")} className={field} />
      </label>
      <label className={label}>
        Sources (optional, one per line: Name | https://link)
        <textarea rows="2" value={form.sources} onChange={set("sources")} className={field} />
      </label>

      {error && <p role="alert" className="font-semibold text-red-700">{error}</p>}
      <div className="flex flex-wrap items-center gap-4 pb-10">
        <button type="button" disabled={Boolean(busy)} onClick={() => save("draft")} className="rounded-full border border-black/30 px-6 py-3 font-semibold disabled:opacity-50">
          Save as Draft
        </button>
        <button type="button" disabled={Boolean(busy)} onClick={() => save("published")} className="rounded-full bg-[#2F4B3A] px-7 py-3 font-semibold text-white disabled:opacity-50">
          {post?.status === "published" ? "Update published post" : "Publish"}
        </button>
        {busy && <span className="text-sm">{busy}</span>}
      </div>
    </main>
  );
}
