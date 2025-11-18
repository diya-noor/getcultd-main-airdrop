import type { StreaksCalendarResponse } from "@/app/types";
import type { DayActivity } from "@/lib/mock-data/streak-data";

export function transformStreakCalendarToActivities(
  data: StreaksCalendarResponse,
): DayActivity[] {
  const activities: DayActivity[] = [];
  const [year, month] = data.month.split("-").map(Number);

  const daysInMonth = new Date(year, month, 0).getDate();
  const participationSet = new Set(data.participationDays);
  const freezerSet = new Set(data.freezerDays);

  // Normalize today to start of day for comparison
  const todayNormalized = new Date();
  todayNormalized.setHours(0, 0, 0, 0);

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${data.month}-${String(day).padStart(2, "0")}`;
    // Create date and normalize to midnight in one step
    const dateObj = new Date(year, month - 1, day, 0, 0, 0, 0);

    let status: DayActivity["status"];

    // Priority 1: Check freezer days (can be past, present, or future)
    if (freezerSet.has(dateStr)) {
      status = "freezer";
    }
    // Priority 2: Check participation days
    else if (participationSet.has(dateStr)) {
      status = "grinded";
    }
    // Priority 3: Days after today (including today) are future
    else if (dateObj.getTime() >= todayNormalized.getTime()) {
      status = "future";
    }
    // Priority 4: Past days without participation or freezer are missed
    else {
      status = "missed";
    }

    activities.push({
      date: dateStr,
      status,
      pointsEarned: status === "grinded" ? 0 : undefined,
    });
  }

  return activities;
}

export function calculateCalendarStreakLevel(activities: DayActivity[]): {
  level: "none" | "okay" | "good" | "legend";
  daysThisMonth: number;
} {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize to start of day

  // Only count days up to and including today
  const passedDays = activities.filter((a) => {
    const activityDate = new Date(a.date);
    activityDate.setHours(0, 0, 0, 0);
    return activityDate <= today && a.status !== "future";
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
