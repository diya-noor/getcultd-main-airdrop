"use client";

import { useState } from "react";
import { Copy, Gift, Info, Users, Building2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { ScrollArea } from "../ui/scroll-area";
import { cn } from "@/lib/utils";
import { DialogDescription } from "@radix-ui/react-dialog";

interface ReferralMetrics {
  usersLanded: number;
  usersSignedUp: number;
  usersQualifiedLow: number;
  usersQualifiedHigh: number;
  usersQualifiedPremium: number;
  rewardsEarned: number;
  rewardsClaimed: number;
  rewardsAvailable: number;
}

interface ProjectMetrics {
  projectsLanded: number;
  projectsSignedUp: number;
  projectsSubscribed: number;
  rewardsEarned: number;
  rewardsClaimed: number;
  rewardsAvailable: number;
}

interface ReferralsModalProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export function ReferralsModal({ isOpen, setIsOpen }: ReferralsModalProps) {
  const [activeTab, setActiveTab] = useState<"users" | "projects">("users");

  // Dummy data until backend is implemented
  const referralLink = "https://dapp.getcultd.com/?ref=abc123";

  const userMetrics: ReferralMetrics = {
    usersLanded: 42,
    usersSignedUp: 28,
    usersQualifiedLow: 12,
    usersQualifiedHigh: 8,
    usersQualifiedPremium: 3,
    rewardsEarned: 19000,
    rewardsClaimed: 5000,
    rewardsAvailable: 14000,
  };

  const projectMetrics: ProjectMetrics = {
    projectsLanded: 15,
    projectsSignedUp: 8,
    projectsSubscribed: 2,
    rewardsEarned: 1000000,
    rewardsClaimed: 0,
    rewardsAvailable: 1000000,
  };

  const copyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      toast.success("Referral link copied to clipboard!");
    } catch (err) {
      toast.error("Failed to copy link");
      console.log(err);
    }
  };

  const claimRewards = () => {
    toast.success("Rewards claimed successfully!");
  };

  const totalRewardsAvailable =
    userMetrics.rewardsAvailable + projectMetrics.rewardsAvailable;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-2xl max-h-[90vh] sm:max-h-[90vh] h-[90vh] sm:h-auto p-0 bg-black/95 border border-white/20 text-white overflow-hidden">
        <DialogTitle className="sr-only">My Referrals</DialogTitle>
        <DialogDescription className="sr-only">
          View and manage your referral links and rewards.
        </DialogDescription>
        <div className="flex items-center justify-between p-6 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Gift className="h-6 w-6 text-custom-purple" />
            <h2 className="text-xl font-bold">My Referrals</h2>
            <Tooltip delayDuration={200}>
              <TooltipTrigger asChild>
                <button className="hidden md:flex items-center">
                  <Info className="h-4 w-4 text-gray-400" />
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <div className="max-w-[320px] space-y-2">
                  <p className="font-medium">How Referral Rewards Work:</p>
                  <div className="text-sm space-y-1">
                    <p>
                      <strong>dApp Users:</strong> Earn 1,000 $CULTD for users
                      with Influence Score &gt; 15, or 2,000 $CULTD each (you +
                      referee) for Score &gt; 99.
                    </p>
                    <p>
                      <strong>Web3 Projects:</strong> Earn 500,000 $CULTD for
                      each project that subscribes and pays via Stripe after
                      signing up through your link.
                    </p>
                  </div>
                </div>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        <ScrollArea className="flex-1 px-6 pb-8 h-full">
          <div className="space-y-6 pb-4">
            {/* Mobile info text */}
            <div className="md:hidden p-3 bg-blue-900/20 rounded-lg border border-blue-500/20">
              <p className="text-xs text-blue-200 font-medium mb-1">
                How Referral Rewards Work:
              </p>
              <div className="text-xs text-blue-100 space-y-1">
                <p>
                  <strong>dApp Users:</strong> Earn 1,000 $CULTD for users with
                  Influence Score &gt; 15, or 2,000 $CULTD each (you + referee)
                  for Score &gt; 99.
                </p>
                <p>
                  <strong>Web3 Projects:</strong> Earn 500,000 $CULTD for each
                  project that subscribes and pays via Stripe after signing up
                  through your link.
                </p>
              </div>
            </div>
            {/* Referral Link Section */}
            <div className="p-4 bg-gray-900/50 rounded-xl border border-white/5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-400 mb-1">
                    Your Referral Link
                  </p>
                  <p className="text-sm font-mono text-white truncate">
                    {referralLink}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={copyReferralLink}
                  className="shrink-0"
                >
                  <Copy className="h-4 w-4" />
                  Copy
                </Button>
              </div>
            </div>

            {/* Reward Summary */}
            <div className="p-4 bg-gradient-to-r from-custom-purple/10 to-transparent rounded-xl border border-custom-purple/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">
                    Total Available Rewards
                  </p>
                  <p className="text-3xl font-bold text-custom-purple">
                    {totalRewardsAvailable.toLocaleString()} $CULTD
                  </p>
                </div>
                {totalRewardsAvailable > 0 && (
                  <Button
                    onClick={claimRewards}
                    className="bg-custom-purple hover:bg-custom-purple/90"
                  >
                    Claim Rewards
                  </Button>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div className="flex bg-gray-900/30 rounded-lg p-1">
              <button
                onClick={() => setActiveTab("users")}
                className={cn(
                  "flex-1 px-4 py-3 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2",
                  activeTab === "users"
                    ? "bg-gray-700 text-white"
                    : "text-gray-400 hover:text-white",
                )}
              >
                <Users className="h-4 w-4" />
                dApp Users Rewards
              </button>
              <button
                onClick={() => setActiveTab("projects")}
                className={cn(
                  "flex-1 px-4 py-3 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2",
                  activeTab === "projects"
                    ? "bg-gray-700 text-white"
                    : "text-gray-400 hover:text-white",
                )}
              >
                <Building2 className="h-4 w-4" />
                Web3 Projects Rewards
              </button>
            </div>

            {/* Metrics Content */}
            {activeTab === "users" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-900/30 rounded-lg">
                    <p className="text-sm text-gray-400 mb-2">Users Landed</p>
                    <p className="text-2xl font-semibold">
                      {userMetrics.usersLanded}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-900/30 rounded-lg">
                    <p className="text-sm text-gray-400 mb-2">
                      Users Signed Up
                    </p>
                    <p className="text-2xl font-semibold">
                      {userMetrics.usersSignedUp}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-gray-900/50 rounded-xl border border-white/5">
                  <h5 className="font-medium mb-4">Users Qualified</h5>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-400">
                        Influence Score &lt; 15 (No reward)
                      </span>
                      <span className="text-lg font-semibold text-gray-300">
                        {userMetrics.usersQualifiedLow}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-400">
                        Influence Score &gt; 15 (1,000 $CULTD)
                      </span>
                      <span className="text-lg font-semibold text-green-400">
                        {userMetrics.usersQualifiedHigh}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-400">
                        Influence Score &gt; 99 (2,000 $CULTD each)
                      </span>
                      <span className="text-lg font-semibold text-custom-purple">
                        {userMetrics.usersQualifiedPremium}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-900/30 rounded-lg text-center">
                    <p className="text-sm text-gray-400 mb-2">Rewards Earned</p>
                    <p className="text-xl font-semibold">
                      {userMetrics.rewardsEarned.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">$CULTD</p>
                  </div>
                  <div className="p-4 bg-gray-900/30 rounded-lg text-center">
                    <p className="text-sm text-gray-400 mb-2">
                      Rewards Claimed
                    </p>
                    <p className="text-xl font-semibold">
                      {userMetrics.rewardsClaimed.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">$CULTD</p>
                  </div>
                  <div className="p-4 bg-custom-purple/20 rounded-lg text-center border border-custom-purple/30">
                    <p className="text-sm text-gray-400 mb-2">
                      Rewards Available
                    </p>
                    <p className="text-xl font-semibold text-custom-purple">
                      {userMetrics.rewardsAvailable.toLocaleString()}
                    </p>
                    <p className="text-xs text-custom-purple/70">$CULTD</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "projects" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-900/30 rounded-lg">
                    <p className="text-sm text-gray-400 mb-2">
                      Projects Landed
                    </p>
                    <p className="text-2xl font-semibold">
                      {projectMetrics.projectsLanded}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-900/30 rounded-lg">
                    <p className="text-sm text-gray-400 mb-2">
                      Projects Signed Up
                    </p>
                    <p className="text-2xl font-semibold">
                      {projectMetrics.projectsSignedUp}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-gray-900/50 rounded-xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-400">
                      Projects Subscribed (Qualified)
                    </span>
                    <span className="text-2xl font-semibold text-custom-purple">
                      {projectMetrics.projectsSubscribed}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    Each qualified project earns you 500,000 $CULTD
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-900/30 rounded-lg text-center">
                    <p className="text-sm text-gray-400 mb-2">Rewards Earned</p>
                    <p className="text-xl font-semibold">
                      {(projectMetrics.rewardsEarned / 1000).toFixed(0)}K
                    </p>
                    <p className="text-xs text-gray-500">$CULTD</p>
                  </div>
                  <div className="p-4 bg-gray-900/30 rounded-lg text-center">
                    <p className="text-sm text-gray-400 mb-2">
                      Rewards Claimed
                    </p>
                    <p className="text-xl font-semibold">
                      {projectMetrics.rewardsClaimed}
                    </p>
                    <p className="text-xs text-gray-500">$CULTD</p>
                  </div>
                  <div className="p-4 bg-custom-purple/20 rounded-lg text-center border border-custom-purple/30">
                    <p className="text-sm text-gray-400 mb-2">
                      Rewards Available
                    </p>
                    <p className="text-xl font-semibold text-custom-purple">
                      {(projectMetrics.rewardsAvailable / 1000).toFixed(0)}K
                    </p>
                    <p className="text-xs text-custom-purple/70">$CULTD</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
