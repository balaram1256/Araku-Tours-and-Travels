const isCloudflarePages = process.env.CF_PAGES === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isCloudflarePages && { output: "export" }),
  images: {
    unoptimized: isCloudflarePages,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
