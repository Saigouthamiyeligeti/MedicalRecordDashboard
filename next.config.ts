import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // allow loading images from your backend
    domains: ["localhost"], // add your backend host if different
  },
  async rewrites() {
    return [
      {
        source: "/uploads/:path*",      // any request to /uploads/... in Next.js
        destination: "http://localhost:7251/uploads/:path*", // proxy to your backend
      },
    ];
  },
};

export default nextConfig;


// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;
