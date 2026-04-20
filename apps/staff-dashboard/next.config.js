/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  env: {
    NEXT_PUBLIC_API_URL: 'https://api-gateway-565625473064.us-central1.run.app',
  },
}

module.exports = nextConfig
