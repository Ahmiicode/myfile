import { revalidatePath } from "next/cache";
import { slugify } from "@/lib/slug";

const text = (value, max) => String(value || "").trim().slice(0, max);
const lines = (value) => String(value || "").split("\n").map((l) => l.trim()).filter(Boolean);
const pairs = (value) =>
  lines(value)
    .map((line) => {
      const at = line.indexOf("|");
      return at < 0 ? null : [line.slice(0, at).trim(), line.slice(at + 1).trim()];
    })
    .filter((p) => p && p[0] && p[1]);

const safeImage = (url) => /^(https:\/\/|\/(?!\/))/.test(url);

// Turns the admin form body into model fields. Returns { data } or { error }.
export function parsePost(body) {
  const title = text(body?.title, 200);
  const slug = slugify(body?.slug || title);
  const status = body?.status === "published" ? "published" : "draft";
  const content = String(body?.content || "").slice(0, 100000);
  const excerpt = text(body?.excerpt, 500);
  const coverImageUrl = text(body?.coverImageUrl, 1000);

  if (!title) return { error: "Title is required." };
  if (!slug) return { error: "Slug is required (letters and numbers)." };
  if (status === "published" && (!excerpt || !content.trim())) return { error: "Excerpt and content are required to publish." };
  if (coverImageUrl && !safeImage(coverImageUrl)) return { error: "The cover image must be an https:// URL." };

  return {
    data: {
      title,
      slug,
      status,
      content,
      excerpt,
      coverImageUrl,
      imageAlt: text(body.imageAlt, 200),
      metaTitle: text(body.metaTitle, 200),
      metaDescription: text(body.metaDescription, 300),
      targetKeyword: text(body.targetKeyword, 120),
      category: text(body.category, 60) || "Web Development",
      takeaways: lines(body.takeaways),
      faqs: pairs(body.faqs).map(([question, answer]) => ({ question, answer })),
      sources: pairs(body.sources)
        .filter(([, url]) => /^https?:\/\//.test(url))
        .map(([name, url]) => ({ name, url })),
    },
  };
}

// Refresh the static blog pages and sitemap right away instead of waiting for the hourly ISR.
export function refreshBlog() {
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/sitemap.xml");
}
