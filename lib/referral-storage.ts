const REFERRAL_CODE_KEY = "cultd_referral_code";

export function storeReferralCode(referralCode: string): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(REFERRAL_CODE_KEY, referralCode);
  } catch (error) {
    console.warn("Failed to store referral code:", error);
  }
}

export function getStoredReferralCode(): string | null {
  if (typeof window === "undefined") return null;

  try {
    return localStorage.getItem(REFERRAL_CODE_KEY);
  } catch (error) {
    console.warn("Failed to get stored referral code:", error);
    return null;
  }
}

export function clearStoredReferralCode(): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(REFERRAL_CODE_KEY);
  } catch (error) {
    console.warn("Failed to clear stored referral code:", error);
  }
}
