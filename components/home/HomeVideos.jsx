import { Section } from "./Section";
import InstagramEmbeds from "./InstagramEmbeds";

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
      <InstagramEmbeds reels={reels} />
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
