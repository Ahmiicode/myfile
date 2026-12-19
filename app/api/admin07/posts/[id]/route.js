import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { parsePost, refreshBlog } from "@/lib/postInput";
import BlogPost from "@/models/BlogPost";

async function findPost(params) {
  const { id } = await params;
  if (!isValidObjectId(id)) return null;
  await connectDB();
  return BlogPost.findById(id);
}

export async function PUT(request, { params }) {
  if (!(await getAdminSession())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const { data, error } = parsePost(await request.json().catch(() => ({})));
  if (error) return NextResponse.json({ error }, { status: 400 });

  try {
    const post = await findPost(params);
    if (!post) return NextResponse.json({ error: "Post not found." }, { status: 404 });
    post.set(data);
    if (data.status === "published" && !post.publishedAt) post.publishedAt = new Date();
    await post.save();
    refreshBlog();
    return NextResponse.json({ id: String(post._id), slug: post.slug });
  } catch (e) {
    if (e?.code === 11000) return NextResponse.json({ error: "That slug is already used by another post." }, { status: 409 });
    return NextResponse.json({ error: "Could not save the post." }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  if (!(await getAdminSession())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  try {
    const post = await findPost(params);
    if (!post) return NextResponse.json({ error: "Post not found." }, { status: 404 });
    await post.deleteOne();
    refreshBlog();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not delete the post." }, { status: 500 });
  }
}
