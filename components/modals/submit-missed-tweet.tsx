"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { toast } from "sonner";
import Link from "next/link";

interface SubmitMissedTweetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SubmitMissedTweetModal({
  isOpen,
  onClose,
}: SubmitMissedTweetModalProps) {
  const [tweetUrl, setTweetUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationMessage, setValidationMessage] = useState("");
  const [validationStatus, setValidationStatus] = useState<"success" | "error" | null>(null);

  const validateTweetUrl = (url: string): boolean => {
    const tweetUrlPattern = /^https?:\/\/(x\.com|twitter\.com)\/\w+\/status\/\d+$/;
    return tweetUrlPattern.test(url);
  };

  const handleSubmit = async () => {
    setValidationMessage("");
    setValidationStatus(null);

    if (!tweetUrl.trim()) {
      setValidationMessage("Please enter a tweet URL");
      setValidationStatus("error");
      return;
    }

    if (!validateTweetUrl(tweetUrl)) {
      setValidationMessage("Please enter a valid tweet URL (e.g., https://x.com/handle/status/1234567890)");
      setValidationStatus("error");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/tweets/manual-collect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ tweetUrl }),
      });

      const data = await res.json();

      if (!res.ok || data.status === "error") {
        setValidationMessage(data.error || "Failed to submit tweet");
        setValidationStatus("error");
        toast.error(data.error || "Failed to submit tweet");
      } else {
        setValidationMessage("Tweet submitted successfully!");
        setValidationStatus("success");
        toast.success("Tweet submitted successfully!");
        setTimeout(() => {
          handleClose();
        }, 1500);
      }
    } catch (error) {
      setValidationMessage("An error occurred while submitting");
      setValidationStatus("error");
      toast.error("An error occurred while submitting");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setTweetUrl("");
    setValidationMessage("");
    setValidationStatus(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogTitle>Submit a missed tweet</DialogTitle>
        <DialogDescription>
          Submit your original tweet if we missed tracking it for this campaign.
        </DialogDescription>

        <div className="space-y-4 mt-4">
          <div>
            <Input
              type="url"
              placeholder="https://x.com/handle/status/1234567890"
              value={tweetUrl}
              onChange={(e) => setTweetUrl(e.target.value)}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Only original tweets. No replies/retweets/quotes.
            </p>
          </div>

          {validationMessage && (
            <div
              className={`text-sm p-3 rounded-md ${
                validationStatus === "success"
                  ? "bg-green-500/10 text-green-500 border border-green-500/20"
                  : "bg-red-500/10 text-red-500 border border-red-500/20"
              }`}
            >
              {validationMessage}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2">
            <Link
              href="#"
              className="text-sm text-custom-purple hover:underline"
              onClick={(e) => {
                e.preventDefault();
                toast.info("Campaign rules information will be displayed here");
              }}
            >
              View Rules
            </Link>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleClose}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                variant="purpleGradient"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
