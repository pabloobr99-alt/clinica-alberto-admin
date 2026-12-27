import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    const gone = ["acupuntura-sevilla","acupuntura","dietetica-sevilla","dietetica","dietista-sevilla","nutricion-sevilla","nutricion"];
    return gone.map((slug) => ({ source: `/${slug}`, destination: "/", permanent: true }));
  },
};

export default nextConfig;
