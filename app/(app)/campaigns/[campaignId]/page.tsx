import Dashboard from "@/components/dashboard/hero";
import { Metadata } from "next";
import { siteConfig } from "../../../config";

type Props = {
  params: Promise<{ campaignId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const campaignId = (await params).campaignId;
  const decodedCampaignId = decodeURIComponent(campaignId);

  // You could fetch campaign details here for dynamic metadata
  // const campaign = await getCampaignById(campaignId);

  return {
    title: `Campaign ${decodedCampaignId} - Earn Crypto Tokens | ${siteConfig.shortName}`,
    description: `Join the ${decodedCampaignId} Web3 campaign and earn cryptocurrency tokens for your social media activity. Real rewards for genuine engagement on X (Twitter).`,
    keywords: [
      "Web3 campaign",
      "crypto earning",
      "Twitter rewards",
      "X rewards",
      "blockchain campaign",
      "token rewards",
      "social media earning",
      "cryptocurrency airdrop",
      `campaign ${decodedCampaignId}`,
      "DeFi rewards",
    ],
    openGraph: {
      title: `Campaign ${decodedCampaignId} - Earn Crypto Tokens`,
      description: `Join the ${decodedCampaignId} Web3 campaign and earn cryptocurrency tokens for your social media activity.`,
      url: `${siteConfig.url}/campaigns/${campaignId}`, // Keep encoded for URL
      type: "website",
      images: [
        {
          url: `${siteConfig.url}/campaigns/${campaignId}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `GrindFi Campaign ${decodedCampaignId} - Earn Crypto Tokens`,
        },
      ],
    },
    twitter: {
      title: `Campaign ${decodedCampaignId} - Earn Crypto Tokens`,
      description: `Join the ${decodedCampaignId} Web3 campaign and earn cryptocurrency tokens for your social media activity.`,
      images: [`${siteConfig.url}/campaigns/${campaignId}/twitter-image`],
    },
    alternates: {
      canonical: `${siteConfig.url}/campaigns/${campaignId}`, // Keep encoded for URL
    },
  };
}

export default async function CampaignPage({ params }: Props) {
  const campaignId = (await params).campaignId;
  const decodedCampaignId = decodeURIComponent(campaignId);

  return (
    <div className="flex justify-center flex-col items-center bg-black gap-11">
      {/* SEO Keywords - Hidden for Search Engines */}
      <div className="sr-only">
        <h1>
          Web3 Campaign {decodedCampaignId} - Cryptocurrency Earning Opportunity
        </h1>
        <p>
          Active blockchain campaign, crypto token rewards, social media
          earning, Twitter campaign rewards, X platform rewards, DeFi token
          airdrop, NFT rewards, Web3 community engagement, decentralized rewards
          program, cryptocurrency earning opportunity, blockchain social
          campaign
        </p>
      </div>
      <main className="w-full">
        <Dashboard name={decodedCampaignId} />
      </main>
    </div>
  );
}
