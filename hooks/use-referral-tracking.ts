import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { recordReferralVisit } from "@/lib/referral-tracking";

export function useReferralTracking() {
  const searchParams = useSearchParams();
  const hasTracked = useRef(false);

  useEffect(() => {
    // Only run on client side and only once
    if (hasTracked.current) return;

    const refCode = searchParams?.get("ref");

    if (refCode) {
      hasTracked.current = true;
      recordReferralVisit(refCode);
    }
  }, [searchParams]);
}
