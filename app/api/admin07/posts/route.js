import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { parsePost, refreshBlog } from "@/lib/postInput";
import BlogPost from "@/models/BlogPost";

export async function POST(request) {
  if (!(await getAdminSession())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const { data, error } = parsePost(await request.json().catch(() => ({})));
  if (error) return NextResponse.json({ error }, { status: 400 });

  try {
    await connectDB();
    const post = await BlogPost.create({ ...data, publishedAt: data.status === "published" ? new Date() : null });
    refreshBlog();
    return NextResponse.json({ id: String(post._id), slug: post.slug }, { status: 201 });
  } catch (e) {
    if (e?.code === 11000) return NextResponse.json({ error: "That slug is already used by another post." }, { status: 409 });
    return NextResponse.json({ error: "Could not save the post." }, { status: 500 });
  }
}
