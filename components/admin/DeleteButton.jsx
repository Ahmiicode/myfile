'use client';

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteButton({ id, title }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function remove() {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setBusy(true);
    const response = await fetch(`/api/admin07/posts/${id}`, { method: "DELETE" }).catch(() => null);
    if (!response?.ok) window.alert("Could not delete the post.");
    setBusy(false);
    router.refresh();
  }

  return (
    <button onClick={remove} disabled={busy} className="text-sm font-semibold text-red-700 underline disabled:opacity-50">
      Delete
    </button>
  );
}
