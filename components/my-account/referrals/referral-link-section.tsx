import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface ReferralLinkSectionProps {
  referralLink?: string;
  isLoading?: boolean;
}

export function ReferralLinkSection({
  referralLink,
  isLoading,
}: ReferralLinkSectionProps) {
  // Extract the referral code from the referralLink
  const getReferralCode = () => {
    if (!referralLink) return "";
    const url = new URL(referralLink);
    return url.searchParams.get("ref") || "";
  };

  const referralCode = getReferralCode();

  const copyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
    } catch (err) {
      toast.error("Failed to copy link");
      console.log(err);
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 bg-gray-900/50 rounded-xl border border-white/5">
        <Skeleton className="h-4 bg-gray-700 mb-2" />
        <Skeleton className="h-5 bg-gray-700" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Referral Links Section */}
      <div className="p-4 bg-gray-900/50 rounded-xl border border-white/5">
        <p className="text-sm text-gray-400 mb-4">Your Referral Links</p>

        <div className="space-y-4">
          {/* dApp Referral Link */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 mb-1">dApp Link</p>
              <div className="flex items-center gap-2">
                <p className="text-sm font-mono text-white break-all flex-1">
                  {referralLink}
                </p>
                {/* Mobile copy button - inline */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyLink(referralLink!)}
                  className="sm:hidden h-8 px-2"
                  disabled={!referralCode}
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>
            {/* Desktop copy button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyLink(referralLink!)}
              className="hidden sm:flex shrink-0 h-9"
              disabled={!referralCode}
            >
              <Copy className="h-4 w-4" />
              Copy Link
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
