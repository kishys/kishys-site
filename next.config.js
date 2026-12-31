/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  async redirects() {
    return [{ source: "/home", destination: "/", permanent: true }];
  },
  // output: 'export',
  // images: {
  //   domains: ['kishansuhirthan.github.io']
  // },
};

module.exports = nextConfig;
