/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/tapiti-vrn',
  assetPrefix: '/tapiti-vrn/',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
