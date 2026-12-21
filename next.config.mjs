/** @type {import('next').NextConfig} */
const nextConfig = {
  // STATIC_EXPORT=1 builds a plain static site in /out (used for previews).
  ...(process.env.STATIC_EXPORT ? { output: 'export', trailingSlash: true } : {}),
  images: { unoptimized: true },
  poweredByHeader: false,
}

export default nextConfig
