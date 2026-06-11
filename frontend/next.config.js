/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost', 'inclusive-edu.uz'],
  },
  env: {
    API_URL: process.env.API_URL || 'http://localhost:3000/api/v1',
  },
  async redirects() {
    return [
      {
        source: '/dashboard',
        destination: '/student/dashboard',
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;