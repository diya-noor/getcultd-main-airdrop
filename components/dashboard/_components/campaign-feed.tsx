"use client";

import { useState } from "react";
import { Campaign } from "@/app/types";
import { useGetTweets } from "@/hooks/get-tweets";
import { TweetCard } from "@/components/ui/tweet-card";
import { SubmitMissedTweetModal } from "@/components/modals/submit-missed-tweet";
import { Spinner } from "@/components/ui/spinner";
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CampaignFeedProps {
  campaign: Campaign;
}

export function CampaignFeed({ campaign }: CampaignFeedProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const { data, isLoading } = useGetTweets({
    campaignId: campaign.id,
    page,
    pageSize,
  });

  const handleTweetClick = (tweetUrl: string) => {
    window.open(tweetUrl, "_blank", "noopener,noreferrer");
  };

  const handlePreviousPage = () => {
    setPage((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNextPage = () => {
    setPage((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalPages = data?.metadata.pagination.total
    ? Math.ceil(data.metadata.pagination.total / pageSize)
    : 0;
  const hasMore = page < totalPages;

  return (
    <>
      <div className="w-full flex flex-col gap-6 mb-20">
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Spinner className="h-8 w-8 text-custom-purple" />
          </div>
        ) : data?.data.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>No tweets found</EmptyTitle>
            </EmptyHeader>
          </Empty>
        ) : (
          <>
            <div className="space-y-4">
              {data?.data.map((tweet) => (
                <TweetCard
                  key={tweet.id}
                  tweet={tweet}
                  onClick={() => handleTweetClick(tweet.url)}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePreviousPage}
                  disabled={page === 1 || isLoading}
                  className="flex items-center gap-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>

                <span className="text-sm text-muted-foreground">
                  Page {page} of {totalPages}
                </span>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleNextPage}
                  disabled={!hasMore || isLoading}
                  className="flex items-center gap-2"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        )}

        {/* Submit Footer - Inline with content */}
        <div className="mt-8 pt-6 border-t border-border">
          <div className="flex items-center justify-center">
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-sm sm:text-base text-muted-foreground hover:text-custom-purple transition-colors"
            >
              Did we miss any of your content?{" "}
              <span className="text-custom-purple font-semibold underline">
                Submit here
              </span>
            </button>
          </div>
        </div>
      </div>

      <SubmitMissedTweetModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
