// Copies the static posts (lib/blog.js, lib/posts/*) into the "blogposts" collection.
// Run: node --env-file=.env.local scripts/migrate-posts.mjs
// Safe to run again: a post whose slug already exists is left untouched.
import fs from "node:fs";
import mongoose from "mongoose";

function load(file, name, scope = {}) {
  const source = fs
    .readFileSync(file, "utf8")
    .replace(/^import .*$/gm, "")
    .replace(/^export function getPost[\s\S]*$/m, "")
    .replace(/^export const /gm, "const ");
  return new Function(...Object.keys(scope), `${source}\nreturn ${name};`)(...Object.values(scope));
}

const pricingPosts = load("lib/posts/pricing.js", "pricingPosts");
const trendingPosts = load("lib/posts/trending.js", "trendingPosts");
const posts = load("lib/blog.js", "posts", { pricingPosts, trendingPosts });

const markdown = (post) =>
  post.sections
    .map((s) => [`## ${s.heading}`, ...(s.paragraphs || []), ...(s.list ? [s.list.map((li) => `- ${li}`).join("\n")] : [])].join("\n\n"))
    .join("\n\n");

await mongoose.connect(process.env.MONGODB_URI);
const collection = mongoose.connection.db.collection("blogposts");
await collection.createIndex({ slug: 1 }, { unique: true });
await collection.createIndex({ status: 1 });

let added = 0;
for (const [index, post] of posts.entries()) {
  // Keep the current order among posts published on the same day.
  const date = new Date(new Date(`${post.date}T12:00:00Z`).getTime() - index * 1000);
  const result = await collection.updateOne(
    { slug: post.slug },
    {
      $setOnInsert: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: markdown(post),
        coverImageUrl: post.image || "",
        imageAlt: post.imageAlt || "",
        metaTitle: post.metaTitle || "",
        metaDescription: post.excerpt,
        targetKeyword: "",
        category: post.category,
        takeaways: post.takeaways || [],
        faqs: post.faqs || [],
        sources: post.sources || [],
        status: "published",
        publishedAt: date,
        createdAt: date,
        updatedAt: date,
      },
    },
    { upsert: true }
  );
  added += result.upsertedCount;
}
console.log(`Static posts: ${posts.length}, newly added: ${added}, in collection: ${await collection.countDocuments()}`);
await mongoose.disconnect();
