/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    // Alias server binaries to false in client bundles
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        sharp: false,
        canvas: false,
      };
    }
    
    return config;
  },
  experimental: {
    // Limit parallel build workers so static generation fits in memory on
    // small machines (prevents "Fatal process out of memory" during build).
    cpus: 2,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.producthunt.com",
      },
    ],
  },
  async redirects() {
    const winner = "/fr/convertir-pdf-releve-bancaire-en-excel";
    return [
      {
        source: "/fr/convertisseur-releve-bancaire",
        destination: winner,
        permanent: true,
      },
      {
        source: "/fr/releve-bancaire-pdf-excel",
        destination: winner,
        permanent: true,
      },
      {
        source: "/fr/convertir-releve-bancaire-en-excel",
        destination: winner,
        permanent: true,
      },
      {
        source: "/fr/convertisseur-releve-bancaire-excel",
        destination: winner,
        permanent: true,
      },
      {
        source: "/fr/releve-bancaire-vers-excel",
        destination: winner,
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Enable Cross-Origin Isolation only on /convert-browser for SharedArrayBuffer & WebGPU
        // (Applying COEP/COOP globally blocks Razorpay's api.razorpay.com checkout iframe)
        source: "/convert-browser",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "credentialless",
          },
        ],
      },
      {
        source: "/convert-browser/:path*",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "credentialless",
          },
        ],
      },
      {
        source: "/app",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/auth/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
