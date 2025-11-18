"use client";

import { Card } from "@/components/ui/card";
import { getCalendarCardPhrase } from "@/lib/utils/streak-helpers";

interface CalendarStreakCardProps {
  calendarDays: number; // Days grinded this month
  totalStreak: number; // Total streak count
  status: string; // Status from API (e.g., "Getting Started", "On Track", etc.)
  className?: string;
  phrase?: string; // Optional stable phrase to prevent re-generation
}

export function CalendarStreakCard({
  calendarDays,
  totalStreak,
  status,
  className,
  phrase: providedPhrase,
}: CalendarStreakCardProps) {
  const phrase = providedPhrase || getCalendarCardPhrase(totalStreak);

  return (
    <Card
      className={`relative overflow-hidden aspect-[1200/630] p-12 flex flex-col justify-center bg-black border border-white/5 ${className}`}
    >
      {/* Subtle accent glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-custom-purple/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10">
        {/* Streak Numbers with Trophy */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-left">
            <p className="text-6xl md:text-8xl font-black text-white mb-2">
              {calendarDays}
            </p>
            <p className="text-lg md:text-xl text-white/50">days this month</p>
          </div>

          <div className="text-7xl md:text-9xl">🏆</div>

          <div className="text-right">
            <p className="text-6xl md:text-8xl font-black text-white mb-2">
              {totalStreak}
            </p>
            <p className="text-lg md:text-xl text-white/50">total streak</p>
          </div>
        </div>

        {/* Quote */}
        <div className="mb-4">
          <p className="text-white/90 text-xl md:text-2xl font-medium leading-relaxed text-center">
            {phrase}
          </p>
        </div>

        {/* Attribution */}
        <div className="flex justify-between items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/logo.png"
            alt="CULTD"
            className="w-6 h-6 md:w-8 md:h-8"
          />
          <p className="text-white font-medium text-base">
            Get<span className="text-custom-purple">CULTD</span>
          </p>
        </div>
      </div>
    </Card>
  );
}
