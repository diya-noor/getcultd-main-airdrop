"use client";

import { Card } from "@/components/ui/card";
import { getGoalCardPhrase } from "@/lib/utils/streak-helpers";

interface StreakGoalCardProps {
  streakDays: number;
  className?: string;
  phrase?: string; // Optional stable phrase to prevent re-generation
}

export function StreakGoalCard({
  streakDays,
  className,
  phrase: providedPhrase,
}: StreakGoalCardProps) {
  const phrase = providedPhrase || getGoalCardPhrase(streakDays);

  return (
    <Card
      className={`relative overflow-hidden aspect-1200/630 p-12 flex flex-col justify-center bg-black border border-white/5 ${className}`}
    >
      {/* Subtle accent glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-custom-purple/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10">
        {/* Streak Number with Trophy */}
        <div className="flex items-center justify-center gap-8 mb-8">
          <div className="text-center">
            <p className="text-8xl md:text-9xl font-black text-white mb-2">
              {streakDays}
            </p>
            <p className="text-2xl md:text-3xl text-white/50">day streak</p>
          </div>

          <div className="text-8xl md:text-9xl">🏆</div>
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
