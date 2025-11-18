import { useState } from "react";
import { ChevronLeft, Gift, Info, ChevronDown, RotateCcw } from "lucide-react";
import { Button } from "../../ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../ui/tooltip";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../ui/collapsible";

interface ReferralHeaderProps {
  onBackToProfile: () => void;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export function ReferralHeader({
  onBackToProfile,
  onRefresh,
  isRefreshing,
}: ReferralHeaderProps) {
  const [isInfoOpen, setIsInfoOpen] = useState(false);

  return (
    <>
      {/* Header with back button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 sm:h-8 sm:w-8 border-2 border-white/20 rounded-full p-1.5 transition-all duration-200 hover:border-white/60 hover:bg-white/10"
            onClick={onBackToProfile}
          >
            <ChevronLeft className="h-full w-full" />
          </Button>
          <div className="flex items-center gap-2 sm:gap-3">
            <Gift className="h-5 w-5 sm:h-6 sm:w-6 text-custom-purple" />
            <h2 className="text-lg sm:text-xl font-bold">My Referrals</h2>

            {/* Desktop tooltip */}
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
                      with Grind Score {">"} 15, or 2,000 $CULTD each (you +
                      referee) for Score {">"} 99. They must be active grinders.
                    </p>
                    <p>
                      <strong>Web3 Projects:</strong> Earn 250,000 $CULTD for
                      each project that subscribes and pays via Stripe after
                      signing up through your link.
                    </p>
                  </div>
                </div>
              </TooltipContent>
            </Tooltip>

            {/* Mobile info button */}
            <button
              className="md:hidden flex items-center"
              onClick={() => setIsInfoOpen(!isInfoOpen)}
            >
              <Info className="h-4 w-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Refresh button */}
        {onRefresh && (
          <div className="absolute top-4 right-[56px] sm:right-[73px] z-50">
            <Button
              variant="ghost"
              size="icon"
              className={`h-8 w-8 sm:h-10 sm:w-10 border-2  border-white/20 rounded-full p-1.5 transition-all duration-200 hover:border-white/60 hover:bg-white/10 ${isRefreshing ? "ms-4" : ""}`}
              onClick={onRefresh}
              disabled={isRefreshing}
            >
              <RotateCcw
                className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
              />
            </Button>
          </div>
        )}
      </div>

      {/* Mobile collapsible info */}
      <Collapsible
        open={isInfoOpen}
        onOpenChange={setIsInfoOpen}
        className="md:hidden"
      >
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            className="w-full justify-between p-3 h-auto bg-blue-900/20 border border-blue-500/20 rounded-lg hover:bg-blue-900/30"
          >
            <span className="text-sm text-blue-200 font-medium">
              How Referral Rewards Work
            </span>
            <ChevronDown
              className={`h-4 w-4 text-blue-200 transition-transform duration-200 ${
                isInfoOpen ? "rotate-180" : ""
              }`}
            />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-2">
          <div className="p-3 bg-blue-900/20 rounded-lg border border-blue-500/20">
            <div className="text-sm text-blue-100 space-y-2">
              <p>
                <strong>dApp Users:</strong> Earn 1,000 $CULTD for users with
                Grind Score {">"} 15, or 2,000 $CULTD each (you + referee) for
                Score {">"} 99. They must be active grinders.
              </p>
              <p>
                <strong>Web3 Projects:</strong> Earn 250,000 $CULTD for each
                project that subscribes and pays via Stripe after signing up
                through your link.
              </p>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </>
  );
}
