
import type { NextConfig } from "next";

const nextConfig: NextConfig ={
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'payload-cms-1-cyyn.onrender.com',
      
    },
  ],
},
};

export default nextConfig;
