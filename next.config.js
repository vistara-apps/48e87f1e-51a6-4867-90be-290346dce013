/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['res.cloudinary.com', 'assets.onchainkit.xyz'],
  },
  env: {
    NEXT_PUBLIC_APP_NAME: 'VidoCraft Blitz',
    NEXT_PUBLIC_APP_TAGLINE: 'Generate professional videos in minutes, no studio needed.',
  },
}

module.exports = nextConfig

