import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

const MAX_BYTES = 4 * 1024 * 1024; // hosting request limit is about 4.5 MB
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];

// Signed upload to Cloudinary. The API secret never leaves the server.
export async function POST(request) {
  if (!(await getAdminSession())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });

  const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = process.env;
  if (!cloud || !key || !secret) return NextResponse.json({ error: "Cloudinary is not configured." }, { status: 500 });

  const file = (await request.formData()).get("file");
  if (!file || typeof file === "string") return NextResponse.json({ error: "No file received." }, { status: 400 });
  if (!TYPES.includes(file.type)) return NextResponse.json({ error: "Use a JPG, PNG, WebP, AVIF or GIF image." }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "Image must be under 4 MB." }, { status: 400 });

  const folder = "blog";
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto.createHash("sha1").update(`folder=${folder}&timestamp=${timestamp}${secret}`).digest("hex");

  const body = new FormData();
  body.append("file", file);
  body.append("api_key", key);
  body.append("timestamp", String(timestamp));
  body.append("folder", folder);
  body.append("signature", signature);

  try {
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: "POST", body });
    const result = await response.json();
    if (!response.ok || !result.secure_url) return NextResponse.json({ error: "Cloudinary rejected the upload." }, { status: 502 });
    return NextResponse.json({ url: result.secure_url });
  } catch {
    return NextResponse.json({ error: "Could not reach Cloudinary." }, { status: 502 });
  }
}
