"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { StreakLeague } from "@/components/profile/streak-league";
import { MyRewardsTab } from "@/components/profile/my-rewards-tab";
import { IntegrationsTab } from "@/components/profile/integrations-tab";
import { ReferralsTab } from "@/components/profile/referrals-tab";
import { MyFeedTab } from "@/components/profile/my-feed-tab";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getSession } from "@/actions/actions";
import { SessionData } from "@/lib/session";
import { getXAuthURL } from "@/lib/api";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";

export default function ProfilePage() {
  const [session, setSession] = useState<SessionData | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchSession = async () => {
      setIsLoading(true);
      const s = await getSession(true);
      setSession(s);
      setIsLoading(false);
    };

    fetchSession();
  }, []);

  const onConnectX = async () => {
    const res = await getXAuthURL();

    if (res.error) {
      toast.error("Something went wrong");
      return;
    }

    const url = res.data.authorizationURL;
    router.push(url);
  };

  if (isLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <Spinner className="size-8 text-custom-purple" />
      </div>
    );
  }

  if (!session?.isLoggedIn) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center gap-6 px-4">
        <h1 className="text-white text-3xl md:text-4xl font-bold text-center">
          Please log in to view your profile
        </h1>
        <p className="text-white/70 text-lg text-center max-w-md">
          Connect your X account to access your profile, track your rewards, and
          manage your integrations.
        </p>
        <Button
          onClick={onConnectX}
          className="text-white bg-custom-purple hover:bg-custom-purple/90 min-h-11 text-base font-semibold py-3 px-8 rounded-full"
        >
          Connect with X
        </Button>
      </div>
    );
  }
  return (
    <div className="relative px-4 w-full pb-12 mx-auto flex flex-col items-center justify-center bg-contain bg-no-repeat bg-center gap-6 sm:gap-8 md:gap-12">
      <main className="w-full">
        <div className="w-full relative mt-4 sm:mt-6 z-10">
          <p className="text-white text-center text-2xl sm:text-3xl md:text-4xl font-bold leading-[130%]">
            Join the <span className="text-custom-purple">DAILY GRIND</span>:
            post on X, earn scores, climb the leaderboard, and compete for{" "}
            <span className="text-[#2cffb5]">rewards</span> from top Web3
            projects!
          </p>
        </div>

        <Tabs
          defaultValue="streak-league"
          className="my-12 max-w-7xl mx-auto w-full"
        >
          <ScrollArea className="w-full">
            <TabsList className="w-max">
              <TabsTrigger value="streak-league">Streak League</TabsTrigger>
              <TabsTrigger value="my-rewards">My Rewards</TabsTrigger>
              <TabsTrigger value="my-feed">My Feed</TabsTrigger>
              <TabsTrigger value="integrations">Integrations</TabsTrigger>
              <TabsTrigger value="referrals">Referrals</TabsTrigger>
            </TabsList>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>

          <div className="w-full mt-6">
            <TabsContent value="streak-league">
              <StreakLeague />
            </TabsContent>
            <TabsContent value="my-rewards">
              <MyRewardsTab />
            </TabsContent>
            <TabsContent value="my-feed">
              <MyFeedTab />
            </TabsContent>
            <TabsContent value="integrations">
              <IntegrationsTab />
            </TabsContent>
            <TabsContent value="referrals">
              <ReferralsTab />
            </TabsContent>
          </div>
        </Tabs>
      </main>
      <Image
        src="/assets/hero-eclipse-1.png"
        alt="hero eclipse 1"
        width={1024}
        height={1024}
        className="absolute top-[-70px] sm:top-[-75px] md:top-[-100px] pointer-events-none"
      />
    </div>
  );
}
