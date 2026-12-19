'use client';

import Script from "next/script";

// Official Instagram embed: each blockquote is turned into an inline player with its caption.
// If the script is blocked, the link inside still opens the reel.
export default function InstagramEmbeds({ reels }) {
  return (
    <>
      <div className="grid items-start justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {reels.map((code) => {
          const url = `https://www.instagram.com/reel/${code}/`;
          return (
            <div key={code} className="max-h-[640px] w-full max-w-[380px] overflow-y-auto rounded-2xl">
              <blockquote
                className="instagram-media"
                data-instgrm-captioned
                data-instgrm-permalink={url}
                data-instgrm-version="14"
                style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.1)", borderRadius: 16, margin: 0, width: "100%", minWidth: 0 }}
              >
                <a href={url} target="_blank" rel="noopener noreferrer" className="block p-6 text-center font-semibold text-[#2F4B3A]">
                  Watch this reel on Instagram
                </a>
              </blockquote>
            </div>
          );
        })}
      </div>
      <Script src="https://www.instagram.com/embed.js" strategy="afterInteractive" onReady={() => window.instgrm?.Embeds.process()} />
    </>
  );
}
