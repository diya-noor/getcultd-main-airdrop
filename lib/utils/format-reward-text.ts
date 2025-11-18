/**
 * Format reward text from API format to human-readable format
 * Examples:
 * - "FREE_5000_CULTD_TOKENS" -> "Free 5,000 $CULTD Tokens"
 * - "STREAK_FREEZER" -> "Streak Freezer"
 * - "VIP_ACCESS" -> "VIP Access"
 */
export function formatRewardText(reward: string): string {
  if (!reward) return "";

  return reward
    .split("_")
    .map((word) => {
      // Keep CULTD as $CULTD
      if (word === "CULTD") {
        return "$CULTD";
      }
      // Format numbers with comma separators
      if (/^\d+$/.test(word)) {
        return parseInt(word, 10).toLocaleString();
      }
      // Capitalize first letter, lowercase rest
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}
