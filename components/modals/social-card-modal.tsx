"use client";

import { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { StreakGoalCard } from "@/components/profile/social-cards/streak-goal-card";
import { CalendarStreakCard } from "@/components/profile/social-cards/calendar-streak-card";
import {
  generateShareUrl,
  getGoalCardPhrase,
  getCalendarCardPhrase,
} from "@/lib/utils/streak-helpers";
import { Copy, Share2 } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import * as htmlToImage from "html-to-image";

interface SocialCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "goal" | "calendar";
  streakDays: number;
  calendarDays?: number;
  calendarStatus?: string;
}

export function SocialCardModal({
  isOpen,
  onClose,
  type,
  streakDays,
  calendarDays,
  calendarStatus = "Getting Started",
}: SocialCardModalProps) {
  const [isCopying, setIsCopying] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Generate phrase once and store it to prevent changes on re-render
  const [stablePhrase] = useState(() => {
    if (type === "goal") {
      return getGoalCardPhrase(streakDays);
    } else {
      return getCalendarCardPhrase(streakDays);
    }
  });

  const handleShare = () => {
    // Create share URL with the stable phrase to match the image
    let text = "";
    if (type === "goal") {
      text = `🔥 Just hit my ${streakDays}-day streak on @GetCULTD!\n\n${stablePhrase}\n\n#CULTDLeague #DailyGrind`;
    } else {
      text = `📅 ${calendarDays} days this month • ${streakDays} day total streak\n\n${stablePhrase}\n\n#GetCULTD #StreakLeague`;
    }

    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "width=550,height=420");
  };

  const handleCopy = async () => {
    if (!cardRef.current) return;

    setIsCopying(true);

    try {
      // Check clipboard API support
      const hasClipboardSupport =
        typeof ClipboardItem !== "undefined" &&
        navigator.clipboard &&
        typeof navigator.clipboard.write === "function";

      if (hasClipboardSupport) {
        // Capture the card as blob using html-to-image
        const blob = await htmlToImage.toBlob(cardRef.current, {
          cacheBust: true,
          pixelRatio: 2,
          backgroundColor: "#000000",
          style: {
            transform: "scale(1)",
          },
        });

        if (!blob) {
          throw new Error("Failed to create image");
        }

        try {
          // Copy to clipboard with proper ClipboardItem
          const item = new ClipboardItem({ "image/png": blob });
          await navigator.clipboard.write([item]);

          toast.success("✓ Card copied to clipboard!", {
            description: "Paste it anywhere to share your achievement",
          });
          setIsCopying(false);
          return;
        } catch (clipboardError) {
          console.error("Clipboard write failed:", clipboardError);
          // Fall through to download
        }
      }

      // Fallback: Download the image
      const dataUrl = await htmlToImage.toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#000000",
      });

      const link = document.createElement("a");
      link.download = `streak-achievement-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();

      toast.success("✓ Card downloaded!", {
        description: hasClipboardSupport
          ? "Clipboard access denied. Image saved instead."
          : "Your browser doesn't support clipboard copying. Image saved instead.",
      });

      setIsCopying(false);
    } catch (error) {
      console.error("Error capturing card:", error);
      toast.error("Failed to copy card", {
        description:
          error instanceof Error ? error.message : "Please try again later",
      });
      setIsCopying(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">
            {type === "goal" ? "🏆 Streak Achievement" : "📅 Calendar Streak"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Card Preview */}
          <div className="w-full" ref={cardRef}>
            {type === "goal" ? (
              <StreakGoalCard streakDays={streakDays} phrase={stablePhrase} />
            ) : (
              <CalendarStreakCard
                calendarDays={calendarDays || 0}
                totalStreak={streakDays}
                status={calendarStatus}
                phrase={stablePhrase}
              />
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleShare}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              aria-label="Share on X (Twitter)"
            >
              <Share2 className="w-4 h-4" />
              Share on X
            </Button>
            <Button
              onClick={handleCopy}
              disabled={isCopying}
              variant="outline"
              className="flex-1"
              aria-label="Copy image to clipboard"
            >
              {isCopying ? (
                <>
                  <Spinner className="w-4 h-4" />
                  Copying...
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Image
                </>
              )}
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Share your achievement with the community!
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
