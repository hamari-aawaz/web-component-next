/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true
    // domains: ['localhost'], // Remove or comment out this line unless you load images from external domains
  },
  reactStrictMode: true,
};

module.exports = nextConfig;
