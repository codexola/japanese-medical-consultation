/** @type {import('next').NextConfig} */

const DEFAULT_BACKEND = 'http://103.179.45.111:8000';

function backendOrigin() {
  return (process.env.BACKEND_URL || DEFAULT_BACKEND).replace(/\/$/, '');
}

function apiRemotePattern() {
  const raw = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
  if (raw.startsWith('/')) {
    try {
      const url = new URL(backendOrigin());
      return {
        protocol: url.protocol.replace(':', ''),
        hostname: url.hostname,
        ...(url.port ? { port: url.port } : {}),
        pathname: '/api/media/**',
      };
    } catch {
      return { protocol: 'http', hostname: 'localhost', port: '8000', pathname: '/api/media/**' };
    }
  }
  try {
    const url = new URL(raw);
    return {
      protocol: url.protocol.replace(':', ''),
      hostname: url.hostname,
      ...(url.port ? { port: url.port } : {}),
      pathname: '/api/media/**',
    };
  } catch {
    return { protocol: 'http', hostname: 'localhost', port: '8000', pathname: '/api/media/**' };
  }
}

const nextConfig = {
  images: {
    remotePatterns: [
      apiRemotePattern(),
      { protocol: 'https', hostname: '**' },
      { protocol: 'http', hostname: 'localhost', port: '8000', pathname: '/api/media/**' },
    ],
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
