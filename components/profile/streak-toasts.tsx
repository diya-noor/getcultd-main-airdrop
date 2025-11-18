import { toast } from "sonner";

/**
 * Show a milestone achievement toast
 */
export function showMilestoneToast(streakDays: number, reward: string) {
  toast.success(`🔥 Congrats! You hit a ${streakDays}-day streak!`, {
    description: `Here's your reward: ${reward}. Next milestone awaits!`,
    duration: 5000,
  });
}

/**
 * Show a freezer auto-activated toast
 */
export function showFreezerAutoToast(streakDays: number) {
  toast.info("🧊 Freezer Activated!", {
    description: `You missed a day, but your Freezer kept the ${streakDays}-day fire alive!`,
    duration: 5000,
  });
}

/**
 * Show a freezer manually activated toast
 */
export function showFreezerManualToast() {
  toast.success("❄️ Freezer is Active!", {
    description:
      "Your streak is protected — remember to grind tomorrow to continue!",
    duration: 5000,
  });
}

/**
 * Show a streak broken toast
 */
export function showStreakBrokenToast(streakDays: number) {
  toast.error(`Your streak has ended at ${streakDays} days`, {
    description: "Restart the fire 🔥 and climb back to the top!",
    duration: 5000,
  });
}

/**
 * Show a calendar achievement toast
 */
export function showCalendarAchievementToast(days: number, level: string) {
  const levelEmoji = level === "legend" ? "👑" : level === "good" ? "⭐" : "✨";

  toast.success(`${levelEmoji} ${level.toUpperCase()}!`, {
    description: `${days} days grinded this month. Keep it going!`,
    duration: 4000,
  });
}

/**
 * Show a daily grind reminder toast
 */
export function showDailyReminder(streakDays: number) {
  toast("🔥 Don't break the streak!", {
    description: `You're on a ${streakDays}-day streak. Grind today to keep it alive!`,
    duration: 4000,
  });
}
