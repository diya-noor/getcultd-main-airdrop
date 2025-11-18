import {
  GOAL_CARD_PHRASES,
  CALENDAR_CARD_PHRASES,
  MILESTONES,
  type Milestone,
} from "../mock-data/streak-data";

/**
 * Get a random phrase for streak goal cards
 */
export function getGoalCardPhrase(milestoneDay: number): string {
  const phrases = GOAL_CARD_PHRASES[milestoneDay];
  if (!phrases || phrases.length === 0) {
    return "Goal reached. Fire unlocked. Grind rewarded.";
  }
  return phrases[Math.floor(Math.random() * phrases.length)];
}

/**
 * Get a random phrase for calendar streak cards
 */
export function getCalendarCardPhrase(streakDays: number): string {
  const phrase =
    CALENDAR_CARD_PHRASES[
      Math.floor(Math.random() * CALENDAR_CARD_PHRASES.length)
    ];
  return phrase.replace("[X]", streakDays.toString());
}

/**
 * Get milestone configuration by day count
 */
export function getMilestoneByDays(days: number): Milestone | undefined {
  return MILESTONES.find((m) => m.days === days);
}

/**
 * Get next milestone after current streak
 */
export function getNextMilestone(currentStreak: number): Milestone | null {
  const next = MILESTONES.find((m) => m.days > currentStreak);
  return next || null;
}

/**
 * Get previous (most recent achieved) milestone
 */
export function getPreviousMilestone(currentStreak: number): Milestone | null {
  const achieved = MILESTONES.filter((m) => m.days <= currentStreak);
  return achieved.length > 0 ? achieved[achieved.length - 1] : null;
}

/**
 * Calculate days until next milestone
 */
export function daysUntilNextMilestone(currentStreak: number): number {
  const next = getNextMilestone(currentStreak);
  return next ? next.days - currentStreak : 0;
}

/**
 * Get reward icon based on reward type
 */
export function getRewardIcon(rewardType: Milestone["rewardType"]): string {
  const icons = {
    tokens: "🌀",
    freezer: "❄️",
    extension: "🧩",
    vip: "⭐",
    physical: "🧢",
  };
  return icons[rewardType] || "🎁";
}

/**
 * Format streak number with suffix (st, nd, rd, th)
 */
export function formatStreakNumber(num: number): string {
  const suffixes = ["th", "st", "nd", "rd"];
  const v = num % 100;
  return num + (suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]);
}

/**
 * Get calendar streak badge config
 */
export function getCalendarBadgeConfig(level: string): {
  label: string;
  color: string;
  bgColor: string;
} {
  switch (level) {
    case "legend":
      return {
        label: "Legend!",
        color: "text-green-500",
        bgColor: "bg-green-500/10",
      };
    case "good":
      return {
        label: "Good!",
        color: "text-blue-500",
        bgColor: "bg-blue-500/10",
      };
    case "okay":
      return {
        label: "Okay",
        color: "text-yellow-500",
        bgColor: "bg-yellow-500/10",
      };
    default:
      return {
        label: "Start",
        color: "text-gray-500",
        bgColor: "bg-gray-500/10",
      };
  }
}

/**
 * Generate X (Twitter) share URL for streak achievement
 */
export function generateShareUrl(
  type: "goal" | "calendar",
  streakDays: number,
  calendarDays?: number,
): string {
  let text = "";

  if (type === "goal") {
    const phrase = getGoalCardPhrase(streakDays);
    text = `🔥 Just hit my ${streakDays}-day streak on @GetCULTD!\n\n${phrase}\n\n#CULTDLeague #DailyGrind`;
  } else {
    const phrase = getCalendarCardPhrase(streakDays);
    text = `📅 ${calendarDays} days this month • ${streakDays} day total streak\n\n${phrase}\n\n#GetCULTD #StreakLeague`;
  }

  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
}

/**
 * Check if a milestone was recently achieved (for auto-showing modal)
 */
export function isRecentMilestone(
  currentStreak: number,
  milestonesAchieved: number[],
): boolean {
  // Check if current streak matches any milestone and hasn't been claimed
  return MILESTONES.some(
    (m) => m.days === currentStreak && !milestonesAchieved.includes(m.days),
  );
}
