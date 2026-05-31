const fallbackUrl = "https://algolens.dev";

export const siteConfig = {
  name: "AlgoLens",
  title: "AlgoLens | Learn Algorithms Through Real-World Systems",
  description:
    "Learn algorithms by seeing where they are actually used. AlgoLens teaches DSA through visuals, practical code, AI, and game development.",
  tagline: "Learn algorithms by seeing where they are actually used.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || fallbackUrl,
  creator: "AlgoLens"
};

export function toAbsoluteUrl(pathname = "/") {
  return new URL(pathname, siteConfig.siteUrl).toString();
}
