export const siteConfig = {
  name: "GrindFi - Web3 Social Media Rewards Platform",
  shortName: "GrindFi",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://dapp.getcultd.com",
  description:
    "Earn cryptocurrency tokens for your social media activity on X (Twitter). Join performance-based airdrops, compete daily, and get rewarded for real engagement in Web3 projects.",
  tagline: "Turn your posts into tokens. Your attention is capital.",
  keywords: [
    "Web3 rewards",
    "crypto airdrops",
    "social media earning",
    "Twitter rewards",
    "X rewards",
    "cryptocurrency tokens",
    "blockchain rewards",
    "performance airdrops",
    "Web3 social",
    "crypto earning",
    "token rewards",
    "decentralized rewards",
    "social proof rewards",
    "engagement rewards",
    "content creator rewards",
  ],
  links: {
    twitter: "https://twitter.com/getcultd",
    website: "https://getcultd.com",
    app: "https://app.getcultd.com",
  },
  creator: {
    name: "GetCULTD",
    twitter: "@getcultd",
    website: "https://getcultd.com",
  },
  ogImage: "/opengraph-image",
  twitterImage: "/twitter-image",
  icon: "/favicon.ico",
};

export type SiteConfig = typeof siteConfig;
