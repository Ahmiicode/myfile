import Link from "next/link";

// Renders text with [label](/path) internal links. Nothing else is interpreted.
export default function RichText({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return part;
    return (
      <Link
        key={i}
        href={m[2]}
        className="font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4"
      >
        {m[1]}
      </Link>
    );
  });
}
