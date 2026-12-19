import { isValidObjectId } from "mongoose";
import { notFound, redirect } from "next/navigation";
import PostForm from "@/components/admin/PostForm";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import BlogPost from "@/models/BlogPost";

export const dynamic = "force-dynamic";

export default async function EditPost({ params }) {
  if (!(await getAdminSession())) redirect("/admin07/login");
  const { id } = await params;
  if (!isValidObjectId(id)) notFound();
  await connectDB();
  const doc = await BlogPost.findById(id).lean();
  if (!doc) notFound();
  // Only plain JSON can be passed to the client form.
  return <PostForm post={{ ...JSON.parse(JSON.stringify(doc)), id }} />;
}
