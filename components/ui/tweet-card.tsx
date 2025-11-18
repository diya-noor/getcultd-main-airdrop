import { Tweet } from "@/app/types";
import { Heart, Repeat2, MessageCircle, Eye, Quote, User } from "lucide-react";

interface TweetCardProps {
  tweet: Tweet;
  onClick?: () => void;
}

export function TweetCard({ tweet, onClick }: TweetCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  return (
    <div
      className="p-4 rounded-lg border border-border hover:border-custom-purple/50 transition-colors cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden shrink-0">
          {tweet.authorProfileImageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={tweet.authorProfileImageUrl}
              alt={tweet.authorUsername}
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
              <User className="h-5 w-5 text-muted-foreground" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-sm truncate">
              @{tweet.authorUsername}
            </span>
            <span className="text-xs text-muted-foreground">
              {formatDate(tweet.createdAt)}
            </span>
          </div>
          <p className="text-sm mb-3 leading-relaxed whitespace-pre-wrap">
            {tweet.text}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 text-xs text-muted-foreground pl-13">
        <div className="flex items-center gap-1">
          <Heart className="h-3.5 w-3.5" />
          {formatNumber(tweet.likeCount)}
        </div>
        <div className="flex items-center gap-1">
          <Repeat2 className="h-3.5 w-3.5" />
          {formatNumber(tweet.retweetCount)}
        </div>
        <div className="flex items-center gap-1">
          <MessageCircle className="h-3.5 w-3.5" />
          {formatNumber(tweet.replyCount)}
        </div>
        <div className="flex items-center gap-1">
          <Quote className="h-3.5 w-3.5" />
          {formatNumber(tweet.quoteCount)}
        </div>
        <div className="flex items-center gap-1">
          <Eye className="h-3.5 w-3.5" />
          {formatNumber(tweet.viewCount)}
        </div>
      </div>
    </div>
  );
}
