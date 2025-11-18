"use client";
import React from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface CampaignActionButtonProps {
  campaign: {
    uuid: string;
    aiPostingEnabled?: boolean;
  };
  isEnded: boolean;
  isJoined: boolean;
  buttonText: string;
  onCampaignClick: () => void;
}

export const CampaignActionButton = React.memo(
  ({
    campaign,
    isEnded,
    isJoined,
    buttonText,
    onCampaignClick,
  }: CampaignActionButtonProps) => {
    const buttonClassName = cn(
      "max-w-fit px-6 z-10 relative font-light",
      isEnded || isJoined ? "bg-black hover:bg-custom-purple/50" : "",
    );

    if (campaign.aiPostingEnabled && !isEnded && !isJoined) {
      return (
        <Tooltip delayDuration={50}>
          <TooltipTrigger asChild>
            <Button
              onClick={onCampaignClick}
              variant="purpleGradient"
              className={buttonClassName}
            >
              <Sparkles />
              {buttonText}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>
              By joining AI-enabled campaigns, you authorize AI agents to post
              on your X account on your behalf
            </p>
          </TooltipContent>
        </Tooltip>
      );
    }

    return (
      <Button
        onClick={onCampaignClick}
        variant="purpleGradient"
        className={buttonClassName}
      >
        {buttonText}
      </Button>
    );
  },
);

CampaignActionButton.displayName = "CampaignActionButton";
