import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const linkClass = "font-bold text-black underline decoration-[#2F4B3A] decoration-2 underline-offset-4";
const listClass = "mb-4 space-y-2 pl-5 text-base font-medium leading-relaxed text-black/70";
const h2 = ({ children }) => <h2 className="mb-4 mt-10 text-2xl font-black tracking-tight first:mt-0 md:text-3xl">{children}</h2>;

// Markdown in the existing blog post styling. Raw HTML in the source is not rendered.
const components = {
  h1: h2,
  h2,
  h3: ({ children }) => <h3 className="mb-3 mt-6 text-xl font-bold">{children}</h3>,
  p: ({ children }) => <p className="mb-4 text-base font-medium leading-relaxed text-black/70">{children}</p>,
  ul: ({ children }) => <ul className={`list-disc ${listClass}`}>{children}</ul>,
  ol: ({ children }) => <ol className={`list-decimal ${listClass}`}>{children}</ol>,
  blockquote: ({ children }) => <blockquote className="mb-4 border-l-4 border-[#2F4B3A] pl-4 italic">{children}</blockquote>,
  table: ({ children }) => (
    <div className="mb-4 overflow-x-auto">
      <table className="w-full border-collapse text-sm [&_td]:border [&_td]:border-black/15 [&_td]:p-2 [&_th]:border [&_th]:border-black/15 [&_th]:p-2 [&_th]:text-left">
        {children}
      </table>
    </div>
  ),
  // eslint-disable-next-line @next/next/no-img-element
  img: ({ src, alt }) => <img src={src} alt={alt || ""} loading="lazy" className="my-6 h-auto w-full rounded-2xl" />,
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link href={href} className={linkClass}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}</a>
    ),
};

export default function Markdown({ children }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  );
}
