import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import AirdropModal from "@/components/ui/modal";
import { Providers } from "./providers";
import { Toaster } from "sonner";
import MyAccount from "@/components/my-account";
import { siteConfig } from "./config";
import { GoogleTagManager } from "@next/third-parties/google";
import ReferralTracker from "@/components/referral-tracker";
import { LegalFooter } from "@/components/legal/footer";
import { Suspense } from "react";

// Fallback to system fonts temporarily
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.shortName,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  keywords: siteConfig.keywords,
  authors: [
    {
      name: siteConfig.creator.name,
      url: siteConfig.creator.website,
    },
  ],
  creator: siteConfig.creator.name,
  publisher: siteConfig.creator.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: siteConfig.icon,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.shortName,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.shortName} - ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    site: siteConfig.creator.twitter,
    creator: siteConfig.creator.twitter,
    images: [
      {
        url: siteConfig.twitterImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.shortName} - ${siteConfig.tagline}`,
      },
    ],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  category: "technology",
  classification: "Web3 Social Media Rewards Platform",
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head suppressHydrationWarning>
        <Script
          id="mwa-shadow-style"
          strategy="afterInteractive"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `(() => {
  try {
    const orig = Element.prototype.attachShadow;
    if (!orig) return;
    Element.prototype.attachShadow = function(init) {
      const root = orig.call(this, init);
      try {
        const ensure = () => {
          try {
            if (root.querySelector('#mobile-wallet-z-index-fix')) return;
            if (
              root.querySelector('#mobile-wallet-adapter-embedded-modal-styles') ||
              root.querySelector('.mobile-wallet-adapter-embedded-modal-container')
            ) {
              const style = document.createElement('style');
              style.id = 'mobile-wallet-z-index-fix';
              style.textContent = '.mobile-wallet-adapter-embedded-modal-container{z-index:5000!important;}';
              root.appendChild(style);
            }
          } catch {}
        };
        ensure();
        const mo = new MutationObserver(ensure);
        mo.observe(root, { childList: true, subtree: true });
      } catch {}
      return root;
    };
  } catch {}
})();`,
          }}
        />
      </head>
      <body
        className={`${inter.className} antialiased min-h-svh bg-black mx-auto`}
      >
        <Providers>
          <Suspense>
            <ReferralTracker />
          </Suspense>
          {children}
          <MyAccount />
          <AirdropModal />
          <Toaster />
          <LegalFooter />
        </Providers>
      </body>
      <GoogleTagManager gtmId="GTM-PDRWJ3PC" />
    </html>
  );
}
