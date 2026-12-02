import { type NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  devIndicators: false,
  reactCompiler: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
