import { Metadata } from "next";
import { siteConfig } from "../../config";

export const metadata: Metadata = {
  title: `Mindshare - Web3 Project Analytics | ${siteConfig.shortName}`,
  description:
    "Track Web3 project mindshare and momentum. Discover trending projects, top gainers, and losers in the crypto ecosystem. Measure verified attention across Web3 projects.",
  keywords: [
    "Web3 mindshare",
    "crypto analytics",
    "blockchain metrics",
    "project momentum",
    "Web3 trends",
    "crypto project tracking",
    "blockchain analytics",
    "project mindshare index",
    "Web3 project analytics",
    "crypto project performance",
    "blockchain project metrics",
    "Web3 attention metrics",
    "crypto project trends",
    "project momentum tracking",
  ],
  openGraph: {
    title: `Mindshare - Web3 Project Analytics | ${siteConfig.shortName}`,
    description:
      "Track Web3 project mindshare and momentum. Discover trending projects and measure verified attention across Web3 projects.",
    url: `${siteConfig.url}/mindshare`,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.shortName} - Mindshare`,
      },
    ],
  },
  twitter: {
    title: `Mindshare - Web3 Project Analytics | ${siteConfig.shortName}`,
    description:
      "Track Web3 project mindshare and momentum. Discover trending projects and measure verified attention.",
    images: [siteConfig.twitterImage],
  },
  alternates: {
    canonical: `${siteConfig.url}/mindshare`,
  },
};

export default function MindshareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

