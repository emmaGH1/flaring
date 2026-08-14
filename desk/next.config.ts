import type { NextConfig } from "next";

const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "flaring";
const isGithubActions = !!process.env.GITHUB_ACTIONS;
// ponytail: basePath/trailingSlash only when deploying to GitHub Pages project site.
const basePath = isGithubActions ? `/${repo}` : "";
const trailingSlash = isGithubActions;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath,
  trailingSlash,
};

export default nextConfig;
