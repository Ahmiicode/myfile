'use client';

import { useState } from "react";
import { signIn } from "next-auth/react";

export default function AdminLogin() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const data = new FormData(e.currentTarget);
    const result = await signIn("credentials", {
      email: data.get("email"),
      password: data.get("password"),
      redirect: false,
    });
    if (result?.ok && !result.error) {
      window.location.href = "/admin07/dashboard";
      return;
    }
    setError("Wrong email or password, or too many attempts. Try again.");
    setBusy(false);
  }

  const field = "mt-1 w-full rounded-lg border border-black/20 bg-white px-4 py-3 text-base outline-none focus:border-[#2F4B3A]";

  return (
    <main className="mx-auto mt-10 max-w-sm">
      <h1 className="mb-6 text-3xl">Admin login</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <label className="block text-sm font-semibold">
          Email
          <input name="email" type="email" autoComplete="username" required className={field} />
        </label>
        <label className="block text-sm font-semibold">
          Password
          <input name="password" type="password" autoComplete="current-password" required className={field} />
        </label>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button disabled={busy} className="w-full rounded-full bg-[#2F4B3A] py-3 font-semibold text-white disabled:opacity-60">
          {busy ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}
