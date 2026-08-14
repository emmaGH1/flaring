import type { NextConfig } from "next";
import path from "node:path";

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
  // ponytail: lock the workspace root to the desk package so the parent pnpm-lock.yaml doesn't confuse Next.js.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
