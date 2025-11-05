/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: [
      // Keep empty/minimal; no heavy UI libs used
    ]
  }
};

export default nextConfig;


