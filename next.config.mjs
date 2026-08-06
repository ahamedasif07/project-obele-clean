import os from "os";

function getLocalIPv4Addresses() {
  const nets = os.networkInterfaces();
  const addresses = new Set(["127.0.0.1", "localhost"]);

  for (const interfaces of Object.values(nets)) {
    for (const net of interfaces ?? []) {
      if (net.family === "IPv4" && !net.internal) {
        addresses.add(net.address);
      }
    }
  }

  return [...addresses];
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: getLocalIPv4Addresses(),
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
