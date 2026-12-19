'use client';

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button onClick={() => signOut({ callbackUrl: "/admin07/login" })} className="rounded-full border border-black/25 px-6 py-2 font-semibold">
      Sign out
    </button>
  );
}
