"use client";

import { useState } from "react";
import { MyRewards } from "@/components/my-account/my-rewards";
import { useGetMeCampaigns } from "@/hooks/get-me-campaigns";
import { Campaign, JoinedCampaigns } from "@/app/types";
import { WithdrawModal } from "@/components/modals/withdraw";

export function GrinderScoresTab() {
  const [openWithdrawModal, setOpenWithdrawModal] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(
    null,
  );

  const participantDataQuery = useGetMeCampaigns();
  const participantData: JoinedCampaigns[] =
    participantDataQuery.data?.data || [];

  return (
    <>
      <div className="">
        <MyRewards
          isLoading={participantDataQuery.isLoading}
          participantData={participantData}
          setIsOpen={setOpenWithdrawModal}
          setSelectCampaign={setSelectedCampaign}
        />
      </div>
      <WithdrawModal
        isOpen={openWithdrawModal}
        setIsOpenAction={setOpenWithdrawModal}
        participantData={participantData}
        campaign={selectedCampaign}
      />
    </>
  );
}
