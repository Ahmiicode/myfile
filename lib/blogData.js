import { connectDB } from "@/lib/mongodb";
import BlogPost from "@/models/BlogPost";

// Reads published posts and shapes them for the existing blog card and post layout.
function toPost(doc) {
  const date = new Date(doc.publishedAt || doc.createdAt);
  return {
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    content: doc.content,
    metaTitle: doc.metaTitle || doc.title,
    metaDescription: doc.metaDescription || doc.excerpt,
    category: doc.category,
    image: doc.coverImageUrl || "",
    imageAlt: doc.imageAlt || doc.title,
    takeaways: doc.takeaways || [],
    faqs: (doc.faqs || []).map((f) => ({ question: f.question, answer: f.answer })),
    sources: (doc.sources || []).map((s) => ({ name: s.name, url: s.url })),
    date: date.toISOString().slice(0, 10),
    updated: new Date(doc.updatedAt || date).toISOString(),
    readingTime: `${Math.max(1, Math.ceil(String(doc.content || "").split(/\s+/).filter(Boolean).length / 200))} min read`,
  };
}

export async function getPublishedPosts() {
  await connectDB();
  const docs = await BlogPost.find({ status: "published" }).sort({ publishedAt: -1, _id: 1 }).lean();
  return docs.map(toPost);
}

export async function getPublishedPost(slug) {
  await connectDB();
  const doc = await BlogPost.findOne({ slug: String(slug), status: "published" }).lean();
  return doc ? toPost(doc) : null;
}
