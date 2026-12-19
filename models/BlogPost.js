import mongoose from "mongoose";

// The database is shared with another project: this model only ever touches "blogposts".
const BlogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ },
    excerpt: { type: String, default: "", maxlength: 500 },
    content: { type: String, default: "" },
    coverImageUrl: { type: String, default: "" },
    metaDescription: { type: String, default: "", maxlength: 300 },
    targetKeyword: { type: String, default: "" },
    status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
    publishedAt: { type: Date, default: null },
    // Extras used by the existing blog layout.
    metaTitle: { type: String, default: "" },
    category: { type: String, default: "Web Development" },
    imageAlt: { type: String, default: "" },
    takeaways: { type: [String], default: [] },
    faqs: { type: [{ _id: false, question: String, answer: String }], default: [] },
    sources: { type: [{ _id: false, name: String, url: String }], default: [] },
  },
  { timestamps: true, collection: "blogposts" }
);

export default mongoose.models.BlogPost || mongoose.model("BlogPost", BlogPostSchema);
