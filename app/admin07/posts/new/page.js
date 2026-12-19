import { redirect } from "next/navigation";
import PostForm from "@/components/admin/PostForm";
import { getAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function NewPost() {
  if (!(await getAdminSession())) redirect("/admin07/login");
  return <PostForm />;
}
