import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repositoryName = "central-de-estudos";

const nextConfig: NextConfig = {
  output: "export",
  ...(isGitHubPages ? { basePath: `/${repositoryName}` } : {}),
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true
};

export default nextConfig;
