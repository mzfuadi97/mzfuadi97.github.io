const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.simpleicons.org" },
    ],
    unoptimized: true,
  },
  output: "export",
  trailingSlash: true,
};

// Server dev memakai folder sendiri, agar "next build" tidak menimpa
// berkas (CSS/JS) milik "next dev" yang sedang berjalan.
module.exports = (phase) =>
  phase === PHASE_DEVELOPMENT_SERVER ? { ...nextConfig, distDir: ".next-dev" } : nextConfig;
