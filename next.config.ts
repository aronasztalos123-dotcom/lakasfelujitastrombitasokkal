import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Demo sites usually hotlink the prospect's existing photos while the
    // real assets are still being collected. Add their host here.
    remotePatterns: [
      // { protocol: "https", hostname: "www.ugyfel-oldala.hu" },
    ],
  },
};

export default nextConfig;
