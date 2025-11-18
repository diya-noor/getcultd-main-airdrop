import { Metadata } from "next";
import { siteConfig } from "../config";
import { CampaignsPageClient } from "@/components/campaigns/campaigns-page-client";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Campaigns - Earn Crypto Tokens | ${siteConfig.shortName}`,
    description:
      "Browse active, upcoming, and finished Web3 campaigns. Join performance-based airdrops, compete daily, and earn cryptocurrency tokens for your social media activity on X (Twitter).",
    keywords: [
      "Web3 campaigns",
      "crypto airdrops",
      "active campaigns",
      "upcoming campaigns",
      "finished campaigns",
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
    openGraph: {
      title: `Campaigns - Earn Crypto Tokens | ${siteConfig.shortName}`,
      description:
        "Browse active, upcoming, and finished Web3 campaigns. Join performance-based airdrops and earn cryptocurrency tokens for your social media activity.",
      url: `${siteConfig.url}`,
      type: "website",
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: `${siteConfig.shortName} - Browse Campaigns`,
        },
      ],
    },
    twitter: {
      title: `Campaigns - Earn Crypto Tokens | ${siteConfig.shortName}`,
      description:
        "Browse active, upcoming, and finished Web3 campaigns. Join performance-based airdrops and earn cryptocurrency tokens.",
      images: [siteConfig.twitterImage],
    },
    alternates: {
      canonical: `${siteConfig.url}`,
    },
  };
}

export default function Page() {
  return <CampaignsPageClient />;
}
