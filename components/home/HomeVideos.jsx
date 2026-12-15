import { Section } from "./Section";

// Add more Instagram reels here: just paste the reel code (the part after /reel/).
const reels = ["DgIepE9x7vs", "DgpU6xPNwnQ", "DfKVBwRNdeb"];

export default function HomeVideos() {
  return (
    <Section
      id="videos"
      title="Videos"
      intro="Short videos where I share web development, AI and business tips."
      tone="alt"
    >
      <div className="grid justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {reels.map((code) => (
          <div
            key={code}
            className="w-full max-w-[380px] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm"
          >
            <iframe
              src={`https://www.instagram.com/reel/${code}/embed`}
              title="Instagram reel by Builds By Ahmad"
              loading="lazy"
              allowFullScreen
              className="block h-[560px] w-full border-0 md:h-[620px]"
            />
          </div>
        ))}
      </div>
      <a
        href="https://www.instagram.com/buildsbyahmad/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-block border-b-2 border-black pb-0.5 text-base font-semibold text-black transition-colors hover:border-[#2F4B3A] hover:text-[#2F4B3A]"
      >
        More videos on Instagram →
      </a>
    </Section>
  );
}
