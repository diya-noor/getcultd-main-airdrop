"use client";

import { Campaign, JoinedCampaigns } from "@/app/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { useMakeWithdrawRequest } from "@/hooks/make-withdraw-request";

interface WithdrawModalProps {
  isOpen: boolean;
  setIsOpenAction: (open: boolean) => void;
  campaign: Campaign | null;
  participantData: JoinedCampaigns[] | null;
}

export function WithdrawModal({
  isOpen,
  setIsOpenAction,
  campaign,
  participantData,
}: WithdrawModalProps) {
  const withdrawMutation = useMakeWithdrawRequest();

  if (!campaign || !participantData) return null;

  const selectedCampaign = participantData.find(
    (item) => item.campaign.id === campaign.id,
  );

  // Helper function to determine if campaign is ongoing
  const isCampaignOngoing = () => {
    // Fallback: calculate based on start date and duration
    const startDate = new Date(campaign.startDate);
    const endDate = new Date(
      startDate.getTime() + campaign.durationDays * 24 * 60 * 60 * 1000,
    );
    const now = new Date();

    return now < endDate;
  };

  const campaignOngoing = isCampaignOngoing();

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpenAction}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Withdraw from {campaign.name}</DialogTitle>
          <DialogDescription>
            Would you like to request a withdrawal to your wallet?
          </DialogDescription>
        </DialogHeader>
        {campaignOngoing && (
          <p className="text-xs text-red-400">
            Withdrawals are only available after the campaign finishes.
          </p>
        )}
        <p className="text-xs text-gray-400">
          Note: CULTD does not process or distribute reward payouts. All
          withdrawals are managed directly by the project admins of the
          campaign.
        </p>
        <DialogFooter>
          <Button
            variant="ghost"
            disabled={withdrawMutation.isPending}
            onClick={() => setIsOpenAction(false)}
          >
            Cancel
          </Button>
          <Button
            onClick={async () => {
              try {
                await withdrawMutation.mutateAsync({
                  campaignId: campaign.id,
                  tokensToWithdraw:
                    selectedCampaign?.availableTokensForWithdraw || 0,
                });

                setIsOpenAction(false);
              } catch (error) {
                console.error(error);
              }
            }}
            disabled={withdrawMutation.isPending || campaignOngoing}
          >
            {withdrawMutation.isPending ? "Withdrawing..." : "Yes, withdraw"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
