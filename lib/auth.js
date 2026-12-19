import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import CredentialsProvider from "next-auth/providers/credentials";
import { getServerSession } from "next-auth";

// Single admin user, from the environment: ADMIN_EMAIL plus either ADMIN_PASSWORD or, better,
// ADMIN_PASSWORD_HASH_B64 (a bcrypt hash, made by: node scripts/create-admin.mjs).
// The hash wins when both are set.
async function passwordMatches(password) {
  const hash = Buffer.from(process.env.ADMIN_PASSWORD_HASH_B64 || "", "base64").toString("utf8");
  if (hash) return bcrypt.compare(password, hash);
  const plain = process.env.ADMIN_PASSWORD || "";
  if (!plain) return false;
  // Compare digests so the check takes the same time whatever was typed.
  const digest = (value) => crypto.createHash("sha256").update(value).digest();
  return crypto.timingSafeEqual(digest(password), digest(plain));
}

// Slows down password guessing. Per server instance, so choose a long password too.
const failures = new Map();
const MAX_FAILURES = 5;
const LOCK_MS = 15 * 60 * 1000;

export const authOptions = {
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 },
  pages: { signIn: "/admin07/login", error: "/admin07/login" },
  providers: [
    CredentialsProvider({
      name: "Admin",
      credentials: { email: { type: "email" }, password: { type: "password" } },
      async authorize(credentials, req) {
        const ip = String(req?.headers?.["x-forwarded-for"] || "local").split(",")[0];
        const record = failures.get(ip);
        if (record && record.count >= MAX_FAILURES && Date.now() - record.at < LOCK_MS) return null;

        const email = String(credentials?.email || "").trim().toLowerCase();
        const adminEmail = String(process.env.ADMIN_EMAIL || "").toLowerCase();
        if (!adminEmail) return null;

        const passwordOk = await passwordMatches(String(credentials?.password || ""));
        if (email !== adminEmail || !passwordOk) {
          const fresh = record && Date.now() - record.at < LOCK_MS ? record.count : 0;
          failures.set(ip, { count: fresh + 1, at: Date.now() });
          return null;
        }
        failures.delete(ip);
        return { id: "admin", email: adminEmail };
      },
    }),
  ],
};

// For server pages and API routes: returns the admin session or null.
export async function getAdminSession() {
  const session = await getServerSession(authOptions);
  return session?.user?.email ? session : null;
}
