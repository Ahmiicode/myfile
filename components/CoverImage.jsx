import Image from "next/image";

// Local and Cloudinary images are optimised; a pasted URL from another host is shown as it is.
export default function CoverImage({ src, alt, sizes, priority }) {
  const optimisable = src.startsWith("/") || src.startsWith("https://res.cloudinary.com/");
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} unoptimized={!optimisable} className="object-cover" />;
}
