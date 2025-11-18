"use client";

import { useState } from "react";
import {
  X,
  ExternalLink,
  Heart,
  Repeat2,
  MessageCircle,
  Eye,
  User,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { DialogDescription } from "@radix-ui/react-dialog";
import { ScrollArea } from "../ui/scroll-area";
import { useGetMindshareContributorDetails } from "@/hooks/get-mindshare-contributor-details";
import { useGetMindshareContributorTweets } from "@/hooks/get-mindshare-contributor-tweets";
import { Spinner } from "@/components/ui/spinner";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

interface ContributorDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  twitterUserId: string;
  twitterHandle: string;
}

export function ContributorDetailsModal({
  isOpen,
  onClose,
  twitterUserId,
  twitterHandle,
}: ContributorDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<"projects" | "tweets">("projects");
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(20);
  const [projectsTimeWindow, setProjectsTimeWindow] = useState("7d");
  const [tweetsTimeWindow, setTweetsTimeWindow] = useState("7d");
  const [limitInput, setLimitInput] = useState("20");

  const { data: details, isLoading: detailsLoading } =
    useGetMindshareContributorDetails(twitterUserId, projectsTimeWindow);
  const { data: tweetsData, isLoading: tweetsLoading } =
    useGetMindshareContributorTweets(twitterUserId, {
      offset,
      limit,
      timeWindow: tweetsTimeWindow,
    });

  const handleTwitterClick = () => {
    window.open(
      `https://x.com/${twitterHandle}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleTabChange = (tab: "projects" | "tweets") => {
    setActiveTab(tab);
    if (tab === "tweets") {
      setOffset(0);
    }
  };

  const handleTweetClick = (tweetId: string) => {
    window.open(
      `https://x.com/${twitterHandle}/status/${tweetId}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleLimitChange = (value: string) => {
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue > 0 && numValue <= 100) {
      setLimit(numValue);
      setLimitInput(value);
      setOffset(0);
    } else {
      setLimitInput(value);
    }
  };

  const handleLimitBlur = () => {
    const numValue = parseInt(limitInput, 10);
    if (isNaN(numValue) || numValue <= 0) {
      setLimitInput("20");
      setLimit(20);
    } else if (numValue > 100) {
      setLimitInput("100");
      setLimit(100);
    } else {
      setLimit(numValue);
    }
    setOffset(0);
  };

  const handlePreviousPage = () => {
    setOffset(Math.max(0, offset - limit));
  };

  const handleNextPage = () => {
    setOffset(offset + limit);
  };

  const totalTweets = tweetsData?.total ? parseInt(tweetsData.total, 10) : 0;
  const hasMore = offset + limit < totalTweets;
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(totalTweets / limit);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 gap-0">
        <DialogTitle className="sr-only">Contributor Details</DialogTitle>
        <DialogDescription className="sr-only">
          View detailed information about this contributor including their
          projects and tweets
        </DialogDescription>

        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden shrink-0">
                {details?.profileImageUrl || tweetsData?.profileImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={
                      details?.profileImageUrl ||
                      tweetsData?.profileImageUrl ||
                      ""
                    }
                    alt={twitterHandle}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const parent = e.currentTarget.parentElement;
                      if (parent) {
                        parent.innerHTML = `<div class="w-full h-full rounded-full border-2 border-border flex items-center justify-center bg-muted"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-muted-foreground"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>`;
                      }
                    }}
                  />
                ) : (
                  <div className="w-full h-full rounded-full border-2 border-border flex items-center justify-center bg-muted">
                    <User className="h-6 w-6 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div>
                <h2
                  className="text-xl font-bold cursor-pointer hover:text-custom-purple transition-colors"
                  onClick={handleTwitterClick}
                >
                  @{twitterHandle}
                </h2>
                {details && (
                  <p className="text-sm text-muted-foreground">
                    Total Reward Points: {details.totalRewardPoints.toFixed(2)}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          <button
            onClick={() => handleTabChange("projects")}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === "projects"
                ? "border-b-2 border-custom-purple text-custom-purple"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Projects ({details?.projects.length ?? 0})
          </button>
          <button
            onClick={() => handleTabChange("tweets")}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === "tweets"
                ? "border-b-2 border-custom-purple text-custom-purple"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Tweets ({tweetsData?.total ?? 0})
          </button>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 max-h-[60vh]">
          <div className="p-6">
            {activeTab === "projects" && (
              <div>
                {/* Controls */}
                <div className="mb-4 flex flex-wrap items-center gap-4 pb-4 border-b border-border">
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-muted-foreground whitespace-nowrap">
                      Time Window:
                    </label>
                    <Select
                      value={projectsTimeWindow}
                      onValueChange={setProjectsTimeWindow}
                    >
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1d">1 Day</SelectItem>
                        <SelectItem value="7d">7 Days</SelectItem>
                        <SelectItem value="30d">30 Days</SelectItem>
                        <SelectItem value="4m">4 Months</SelectItem>
                        <SelectItem value="1y">1 Year</SelectItem>
                        <SelectItem value="all">All Time</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {detailsLoading ? (
                  <div className="flex justify-center items-center py-12">
                    <Spinner className="h-8 w-8 text-custom-purple" />
                  </div>
                ) : details?.projects.length === 0 ? (
                  <Empty className="border-0">
                    <EmptyHeader>
                      <EmptyTitle>No projects found</EmptyTitle>
                    </EmptyHeader>
                  </Empty>
                ) : (
                  <div className="space-y-3">
                    {details?.projects.map((project) => (
                      <div
                        key={project.projectId}
                        className="p-4 rounded-lg border border-border hover:border-custom-purple/50 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">
                            @{project.projectHandle}
                          </h3>
                          <span className="text-sm text-custom-purple font-medium">
                            {project.rewardPoints.toFixed(2)} pts
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">
                              Contributor Score
                            </p>
                            <p className="font-medium">
                              {project.contributorRawScore.toFixed(4)}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">
                              Project Mindshare
                            </p>
                            <p className="font-medium">
                              {project.projectMindsharePercentage.toFixed(3)}%
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "tweets" && (
              <div>
                {/* Controls */}
                <div className="mb-4 flex flex-wrap items-center gap-4 pb-4 border-b border-border">
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-muted-foreground whitespace-nowrap">
                      Time Window:
                    </label>
                    <Select
                      value={tweetsTimeWindow}
                      onValueChange={(value) => {
                        setTweetsTimeWindow(value);
                        setOffset(0);
                      }}
                    >
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1d">1 Day</SelectItem>
                        <SelectItem value="7d">7 Days</SelectItem>
                        <SelectItem value="30d">30 Days</SelectItem>
                        <SelectItem value="4m">4 Months</SelectItem>
                        <SelectItem value="1y">1 Year</SelectItem>
                        <SelectItem value="all">All Time</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="text-sm text-muted-foreground whitespace-nowrap">
                      Limit:
                    </label>
                    <Input
                      type="number"
                      min="1"
                      max="100"
                      value={limitInput}
                      onChange={(e) => handleLimitChange(e.target.value)}
                      onBlur={handleLimitBlur}
                      className="w-20"
                    />
                  </div>

                  {totalTweets > 0 && (
                    <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
                      <span>
                        Showing {offset + 1}-
                        {Math.min(offset + limit, totalTweets)} of {totalTweets}
                      </span>
                    </div>
                  )}
                </div>

                {tweetsLoading ? (
                  <div className="flex justify-center items-center py-12">
                    <Spinner className="h-8 w-8 text-custom-purple" />
                  </div>
                ) : tweetsData?.tweets.length === 0 ? (
                  <Empty className="border-0">
                    <EmptyHeader>
                      <EmptyTitle>No tweets found</EmptyTitle>
                    </EmptyHeader>
                  </Empty>
                ) : (
                  <>
                    <div className="space-y-4">
                      {tweetsData?.tweets.map((tweet) => (
                        <div
                          key={tweet.tweetId}
                          className="p-4 rounded-lg border relative border-border hover:border-custom-purple/50 transition-colors cursor-pointer"
                          onClick={() => handleTweetClick(tweet.tweetId)}
                        >
                          <p className="text-sm mb-3 leading-relaxed">
                            {tweet.text}
                          </p>

                          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                            <div className="flex items-center gap-1">
                              <Heart className="h-3.5 w-3.5" />
                              {tweet.likes}
                            </div>
                            <div className="flex items-center gap-1">
                              <Repeat2 className="h-3.5 w-3.5" />
                              {tweet.retweets}
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageCircle className="h-3.5 w-3.5" />
                              {tweet.replies}
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="h-3.5 w-3.5" />
                              {tweet.views}
                            </div>
                            <div className="ml-auto">
                              {new Date(tweet.createdAt).toLocaleDateString()}
                            </div>
                          </div>

                          {tweet.projectMentions.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {tweet.projectMentions.map((mention) => (
                                <span
                                  key={mention.projectId}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-custom-purple/10 text-custom-purple text-xs"
                                >
                                  @{mention.projectHandle}
                                  <span className="text-muted-foreground">
                                    ({mention.contribution.toFixed(2)}%)
                                  </span>
                                </span>
                              ))}
                            </div>
                          )}

                          <ExternalLink className="h-4 w-4 absolute top-4 right-4 text-muted-foreground" />
                        </div>
                      ))}
                    </div>

                    {/* Pagination */}
                    {totalTweets > limit && (
                      <div className="mt-6 flex items-center justify-between pt-4 border-t border-border">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handlePreviousPage}
                          disabled={offset === 0 || tweetsLoading}
                          className="flex items-center gap-2"
                        >
                          <ChevronLeft className="h-4 w-4" />
                          Previous
                        </Button>

                        <span className="text-sm text-muted-foreground">
                          Page {currentPage} of {totalPages}
                        </span>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleNextPage}
                          disabled={!hasMore || tweetsLoading}
                          className="flex items-center gap-2"
                        >
                          Next
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
