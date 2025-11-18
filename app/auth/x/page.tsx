import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { getXAuthURL } from "@/lib/api";
import Link from "next/link";
import Authenticator from "./authenticator";
import { Metadata } from "next";
import { Twitter } from "lucide-react";
import { siteConfig } from "@/app/config";

export const metadata: Metadata = {
  title: "Connect X | @GetCULTD",
  description: "Join campaigns and earn rewards using @GetCULTD Airdrop",
  openGraph: {
    title: "Connect Your X Account - GrindFi",
    description:
      "Connect your X (Twitter) account to join campaigns and start earning cryptocurrency rewards.",
    url: `${siteConfig.url}/auth/x`,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/auth/x/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Connect X Account - GrindFi",
      },
    ],
  },
  twitter: {
    title: "Connect Your X Account - GrindFi",
    description:
      "Connect your X (Twitter) account to join campaigns and start earning cryptocurrency rewards.",
    images: [`${siteConfig.url}/auth/x/twitter-image`],
  },
};

export default async function XAuth({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;

  if (!params.state || !params.code) {
    const { data } = await getXAuthURL();
    if (!data) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <Dialog open={true} onOpenChange={() => {}}>
            <DialogContent
              className="sm:max-w-md border-border bg-card"
              onPointerDownOutside={(e) => e.preventDefault()}
            >
              <DialogTitle className="sr-only">Connection Error</DialogTitle>
              <div className="flex flex-col items-center space-y-4 text-center p-6">
                <Twitter className="h-12 w-12 text-destructive" />
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold text-foreground">
                    Connection Error
                  </h2>
                  <p className="text-muted-foreground">
                    Something went wrong while setting up X authentication.
                    Please try again.
                  </p>
                </div>
                <Button
                  onClick={() => window.location.reload()}
                  variant="default"
                >
                  Try Again
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      );
    }
    const { authorizationURL } = data;
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Dialog open={true} onOpenChange={() => {}}>
          <DialogContent
            className="sm:max-w-md border-border bg-card"
            onPointerDownOutside={(e) => e.preventDefault()}
          >
            <DialogTitle className="sr-only">
              Connect Your X Account
            </DialogTitle>
            <div className="flex flex-col items-center space-y-4 text-center p-6">
              <Twitter className="h-12 w-12 text-primary" />
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-foreground">
                  Connect Your X Account
                </h2>
                <p className="text-muted-foreground">
                  Connect your X (Twitter) account to join campaigns and start
                  earning rewards.
                </p>
              </div>
              <Link href={authorizationURL} prefetch>
                <Button size="lg" variant="default">
                  Connect X Account
                </Button>
              </Link>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return <Authenticator code={params.code} state={params.state} />;
}
