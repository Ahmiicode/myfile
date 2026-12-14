/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "upload.wikimedia.org" },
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
