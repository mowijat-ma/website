import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // Emits .next/standalone, which the Docker image runs with `node server.js`.
  output: "standalone",
  images: {
    remotePatterns: [
      new URL("https://mowijat.wordpress.com/**"),
      new URL("https://slategrey-wolverine-872895.hostingersite.com/**"),
    ],
  },
  typedRoutes: true,
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
