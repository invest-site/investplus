/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/investplus',
  trailingSlash: true,
};

export default nextConfig;
