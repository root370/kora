/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'sheying-1258534340.cos.ap-shanghai.myqcloud.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'static.latentspace.top',
        pathname: '/**',
      }
    ],
  },
};

module.exports = nextConfig;
