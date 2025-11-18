export type DayStatus = "grinded" | "freezer" | "missed" | "future";

export interface DayActivity {
  date: string; // YYYY-MM-DD format
  status: DayStatus;
  pointsEarned?: number;
}

export interface Milestone {
  days: number;
  reward: string;
  rewardType: "tokens" | "freezer" | "extension" | "vip" | "physical";
  claimed?: boolean;
}

export interface StreakData {
  currentStreak: number;
  totalFreezerCount: number;
  freezersUsedThisMonth: number;
  lastActivityDate: Date;
  nextMilestone: Milestone;
  previousMilestone: Milestone | null;
  calendarActivity: Record<string, DayActivity[]>; // key: YYYY-MM
  milestonesAchieved: number[];
  rewardsEarned: {
    milestone: number;
    reward: string;
    claimed: boolean;
  }[];
  freezerActive: boolean; // Is freezer active for today?
}

// All milestone configurations
export const MILESTONES: Milestone[] = [
  { days: 7, reward: "500 $CULTD Tokens", rewardType: "tokens" },
  { days: 10, reward: "1 Streak Freezer", rewardType: "freezer" },
  {
    days: 30,
    reward: "Chrome Extension Access + 1 Freezer",
    rewardType: "extension",
  },
  { days: 50, reward: "1,000 $CULTD Tokens + 1 Freezer", rewardType: "tokens" },
  { days: 100, reward: "3 Streak Freezers", rewardType: "freezer" },
  { days: 200, reward: "CULTD Cap", rewardType: "physical" },
  { days: 365, reward: "VIP Platform Status", rewardType: "vip" },
];

// Phrases for streak goal cards
export const GOAL_CARD_PHRASES: Record<number, string[]> = {
  7: ["7 days in. The habit's born. Let's turn it into legend."],
  30: [
    "30 days non-stop. The Chrome extension's unlocked. So am I.",
    "Goal reached. Fire unlocked. Grind rewarded.",
  ],
  50: ["50 days. Still grinding. Still undefeated. 🔥"],
  100: [
    "100 days of fire. No streak broken. No day wasted.",
    "0 excuses. 100 days. 1 CULT.",
    "Every day counts — mine just counted 100 in a row.",
  ],
  365: [
    "365 days. The year I became the attention. #VIPGrinder",
    "365 days of attention alchemy. I mint capital from culture.",
  ],
};

// Phrases for calendar streak cards
export const CALENDAR_CARD_PHRASES: string[] = [
  "Once Grinder - always a Grinder. Let's GKN grow!",
  "No bots. No breaks. Just pure grind. #GetCULTD",
  "Attention is capital. And I'm compounding daily.",
  "Grinding isn't a habit anymore. It's a lifestyle. 🔥",
  "Days streaked: [X]. Ego streaked: infinite. #CULTDLeague",
  "Another day, another flame. The CULT never sleeps.",
  "The leaderboard isn't my goal. It's my playground.",
  "Missed sleep, not streaks.",
  "Born to grind. Built to earn. Forged in CULTD.",
  "I don't chase airdrops. I create them.",
  "Grind. Earn. Repeat. The CULTD way.",
  "Discipline > dopamine. The streak lives on.",
  "Consistency beats hype. Every. Single. Time.",
  "You can fake followers, not streaks. #CULTD",
  "Grind doesn't lie. Neither does my streak.",
  "Started with 1 tweet. Now I'm fireproof. 🔥",
];

// Generate mock calendar data for current month
function generateCalendarData(): Record<string, DayActivity[]> {
  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;

  const daysInMonth = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0,
  ).getDate();
  const activities: DayActivity[] = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const date = `${currentMonth}-${String(day).padStart(2, "0")}`;
    const dateObj = new Date(today.getFullYear(), today.getMonth(), day);

    let status: DayStatus;
    if (dateObj > today) {
      status = "future";
    } else if (day === 3) {
      // Freezer used on day 3
      status = "freezer";
    } else if (day === 15) {
      // Missed day 15
      status = "missed";
    } else {
      status = "grinded";
    }

    activities.push({
      date,
      status,
      pointsEarned:
        status === "grinded" ? Math.floor(Math.random() * 50) + 10 : 0,
    });
  }

  return { [currentMonth]: activities };
}

// Mock data
export const mockStreakData: StreakData = {
  currentStreak: 46,
  totalFreezerCount: 2,
  freezersUsedThisMonth: 1,
  lastActivityDate: new Date(),
  nextMilestone: MILESTONES.find((m) => m.days === 50)!,
  previousMilestone: MILESTONES.find((m) => m.days === 30)!,
  calendarActivity: generateCalendarData(),
  milestonesAchieved: [7, 10, 30],
  rewardsEarned: [
    { milestone: 7, reward: "500 $CULTD Tokens", claimed: true },
    { milestone: 10, reward: "1 Streak Freezer", claimed: true },
    {
      milestone: 30,
      reward: "Chrome Extension Access + 1 Freezer",
      claimed: true,
    },
  ],
  freezerActive: false,
};

// Helper to get current month calendar data
export function getCurrentMonthActivities(): DayActivity[] {
  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  return mockStreakData.calendarActivity[currentMonth] || [];
}

// Helper to calculate calendar streak level
export function getCalendarStreakLevel(): {
  level: "none" | "okay" | "good" | "legend";
  daysThisMonth: number;
} {
  const activities = getCurrentMonthActivities();
  const today = new Date();
  const currentDay = today.getDate();

  const passedDays = activities.filter((a) => {
    const activityDay = parseInt(a.date.split("-")[2]);
    return activityDay <= currentDay;
  });

  const grindedDays = passedDays.filter(
    (a) => a.status === "grinded" || a.status === "freezer",
  ).length;

  const allPastDaysGrinded = passedDays.every(
    (a) => a.status === "grinded" || a.status === "freezer",
  );

  let level: "none" | "okay" | "good" | "legend" = "none";

  if (grindedDays >= 15 && allPastDaysGrinded) {
    level = "legend";
  } else if (grindedDays >= 10) {
    level = "good";
  } else if (grindedDays >= 3) {
    level = "okay";
  }

  return { level, daysThisMonth: grindedDays };
}

// Helper to get next milestone goals for progress bar
export function getProgressBarMilestones(currentStreak: number): number[] {
  // Find the previous achieved milestone and next 3 milestones
  const sorted = MILESTONES.map((m) => m.days).sort((a, b) => a - b);

  // Find where current streak sits
  const nextIndex = sorted.findIndex((days) => days > currentStreak);

  if (nextIndex === -1) {
    // Beyond all milestones, show last 4
    return sorted.slice(-4);
  }

  if (nextIndex === 0) {
    // Before first milestone, show first 4
    return sorted.slice(0, 4);
  }

  // Show previous + next 3
  return sorted.slice(Math.max(0, nextIndex - 1), nextIndex + 3);
}
