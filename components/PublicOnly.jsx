'use client';

import { usePathname } from "next/navigation";

// Hides the public header, footer and WhatsApp button inside the admin area.
export default function PublicOnly({ children }) {
  return usePathname()?.startsWith("/admin07") ? null : children;
}
