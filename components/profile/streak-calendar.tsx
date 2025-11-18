"use client";

import { Calendar } from "../ui/calendar";
import { Card, CardContent } from "../ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { getCalendarBadgeConfig } from "@/lib/utils/streak-helpers";
import type { DayActivity } from "@/lib/mock-data/streak-data";
import { DayButton } from "react-day-picker";
import { Spinner } from "@/components/ui/spinner";

interface StreakCalendarProps {
  activities: DayActivity[];
  status: string;
  daysThisMonth: number;
  selectedMonth: string;
  onMonthChange: (month: string) => void;
  isLoading: boolean;
}

export function StreakCalendar({
  activities,
  status,
  daysThisMonth,
  selectedMonth,
  onMonthChange,
  isLoading,
}: StreakCalendarProps) {
  // Note: status is now from API (e.g., "Getting Started", "On Track", etc.)
  // We don't need the badge config anymore since we'll display the status directly

  // Parse the selected month to create a Date object for the calendar
  const [year, month] = selectedMonth.split("-").map(Number);
  const calendarMonth = new Date(year, month - 1, 1);

  // Create a map of date to activity
  const activityMap = new Map(activities.map((a) => [a.date, a]));

  // Custom day renderer
  const DayContent = (props: React.ComponentProps<typeof DayButton>) => {
    const { day } = props;
    // Format date in local timezone to avoid timezone shift issues
    const year = day.date.getFullYear();
    const month = String(day.date.getMonth() + 1).padStart(2, "0");
    const dayNum = String(day.date.getDate()).padStart(2, "0");
    const dateStr = `${year}-${month}-${dayNum}`;

    // Check if this day is from the current selected month or an outside day
    const [selectedYear, selectedMonthNum] = selectedMonth
      .split("-")
      .map(Number);
    const isOutsideDay =
      day.date.getMonth() + 1 !== selectedMonthNum ||
      day.date.getFullYear() !== selectedYear;

    // Check if this is today or yesterday
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const dayDate = new Date(day.date);
    dayDate.setHours(0, 0, 0, 0);

    const isToday = dayDate.getTime() === today.getTime();
    const isYesterday = dayDate.getTime() === yesterday.getTime();
    const isProcessing = isToday || isYesterday;

    const activity = activityMap.get(dateStr);

    const getStatusIcon = () => {
      if (isProcessing) {
        return <Spinner className="h-3 w-3" />;
      }
      if (!activity) return null;
      switch (activity.status) {
        case "grinded":
          return "✓";
        case "freezer":
          return "❄️";
        default:
          return null;
      }
    };

    const getStatusColor = () => {
      if (isProcessing) {
        return "bg-yellow-500/20 hover:bg-yellow-500/30";
      }
      if (!activity) return "";
      switch (activity.status) {
        case "grinded":
          return "bg-green-500/20 hover:bg-green-500/30";
        case "freezer":
          return "bg-blue-500/20 hover:bg-blue-500/30";
        case "missed":
          return "bg-red-500/10 hover:bg-red-500/20";
        default:
          return "";
      }
    };

    const getTooltipText = () => {
      if (isProcessing) {
        return "Processing...";
      }
      if (!activity) {
        return "No activity";
      }

      switch (activity.status) {
        case "grinded":
          return "Grinded ✓";
        case "freezer":
          return "Freezer Used ❄️";
        case "missed":
          return "Missed 😢";
        default:
          return "No activity";
      }
    };

    const statusIcon = getStatusIcon();

    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className={`relative w-full h-full flex items-center justify-center ${getStatusColor()} ${isOutsideDay ? "opacity-40" : ""}`}
          >
            <DayButton {...props} />
            {statusIcon && (
              <span className="absolute top-0.5 right-0.5 text-[10px] pointer-events-none flex items-center justify-center">
                {statusIcon}
              </span>
            )}
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{getTooltipText()}</p>
        </TooltipContent>
      </Tooltip>
    );
  };

  // Handle month navigation
  const handleMonthChange = (date: Date | undefined) => {
    if (date) {
      const newMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      onMonthChange(newMonth);
    }
  };

  return (
    <Card className="w-full">
      <CardContent className="p-4 sm:p-6 relative">
        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-20 rounded-lg">
            <Spinner className="h-8 w-8 text-muted-foreground" />
          </div>
        )}
        {/* Calendar */}
        <Calendar
          mode="single"
          month={calendarMonth}
          onMonthChange={handleMonthChange}
          showOutsideDays={true}
          className="bg-transparent p-0 w-full mx-auto [&_table]:w-full"
          components={{
            DayButton: DayContent,
          }}
        />
      </CardContent>
    </Card>
  );
}
