"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupButton,
  InputGroupText,
} from "@/components/ui/input-group";
import { Send, Link2, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { useManualTweetCollect } from "@/hooks/use-manual-tweet-collect";

export function MyFeedTab() {
  const [tweetInput, setTweetInput] = useState("");
  const { mutateAsync, isPending } = useManualTweetCollect();

  const extractTweetId = (input: string): string | null => {
    const trimmed = input.trim();

    // Check if it's just a tweet ID (numeric string)
    if (/^\d+$/.test(trimmed)) {
      return trimmed;
    }

    // Extract from various Twitter/X URL formats
    const patterns = [
      /(?:twitter\.com|x\.com)\/\w+\/status\/(\d+)/,
      /status\/(\d+)/,
    ];

    for (const pattern of patterns) {
      const match = trimmed.match(pattern);
      if (match) {
        return match[1];
      }
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!tweetInput.trim()) {
      toast.error("Please enter a tweet URL or ID");
      return;
    }

    const trimmed = tweetInput.trim();
    const tweetId = extractTweetId(trimmed);

    // Determine if it's a URL or just an ID
    const isUrl = trimmed.includes("x.com") || trimmed.includes("twitter.com");

    try {
      if (isUrl) {
        await mutateAsync({ url: trimmed });
      } else if (tweetId) {
        await mutateAsync({ id: tweetId });
      } else {
        toast.error("Invalid tweet URL or ID format");
        return;
      }

      setTweetInput("");
    } catch (error) {
      // Error already handled by mutation hook
    }
  };

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <div className="flex items-center gap-2 sm:gap-3">
        <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6 text-custom-purple" />
        <h2 className="text-lg sm:text-xl font-bold">My Feed</h2>
      </div>

      {/* Submit Tweet Form */}
      <div className="p-4 sm:p-6 border border-muted/30 rounded-lg bg-[rgba(255,255,255,0.03)]">
        <div className="flex flex-col gap-4">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-white mb-2">
              Submit Your Tweet
            </h3>
            <p className="text-sm text-muted-foreground">
              Submit your tweet by pasting the tweet URL or tweet ID below
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:block gap-3"
          >
            <InputGroup className="bg-background/50 border-muted/50">
              <InputGroupAddon align="inline-start">
                <InputGroupText>
                  <Link2 />
                </InputGroupText>
              </InputGroupAddon>
              <InputGroupInput
                type="text"
                placeholder="https://x.com/username/status/123... or tweet ID"
                value={tweetInput}
                onChange={(e) => setTweetInput(e.target.value)}
                disabled={isPending}
              />
              <InputGroupAddon align="inline-end" className="hidden sm:flex">
                <InputGroupButton
                  type="submit"
                  disabled={isPending || !tweetInput.trim()}
                  variant="default"
                  size="sm"
                  className="bg-custom-purple hover:bg-custom-purple/90 text-white"
                >
                  {isPending ? (
                    <>
                      <div className="h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Submitting
                    </>
                  ) : (
                    <>
                      <Send />
                      Submit
                    </>
                  )}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <Button
              type="submit"
              disabled={isPending || !tweetInput.trim()}
              variant="default"
              className="w-full sm:hidden bg-custom-purple hover:bg-custom-purple/90 text-white"
            >
              {isPending ? (
                <>
                  <div className="h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting
                </>
              ) : (
                <>
                  <Send />
                  Submit
                </>
              )}
            </Button>
          </form>

          <div className="flex flex-col gap-2 text-xs text-muted-foreground">
            <p className="font-medium text-white/70">Supported formats:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Full URL: https://x.com/username/status/1234567890</li>
              <li>
                Twitter URL: https://twitter.com/username/status/1234567890
              </li>
              <li>Tweet ID: 1234567890</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
