/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // No 3840px variants: nothing on the site is displayed anywhere near that wide.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    remotePatterns: [
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  async redirects() {
    return [
      // Canonical host is www. Only matches the bare domain, so it cannot loop.
      {
        source: "/:path*",
        has: [{ type: "host", value: "buildsbyahmad.online" }],
        destination: "https://www.buildsbyahmad.online/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
