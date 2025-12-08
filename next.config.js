/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable SWC to avoid thread pool crashes on shared hosting
  swcMinify: false,
  compiler: {
    // Use Babel instead of SWC
  },
  images: {
    domains: ['localhost'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Reduce memory usage during build
  experimental: {
    workerThreads: false,
    cpus: 1,
  },
}

module.exports = nextConfig
