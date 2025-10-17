/** @type {import('next').NextConfig} */
const nextConfig = {
  // Production optimizations
  output: 'standalone',
  
  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  
  // Disable network URL display in development
  devIndicators: {
    buildActivity: false,
  },
  
  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  // Disable static optimization for pages with useSearchParams
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },
}

module.exports = nextConfig

