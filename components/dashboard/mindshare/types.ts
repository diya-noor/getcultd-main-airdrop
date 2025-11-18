export type TimeWindow = "1d" | "7d" | "30d" | "4m" | "1y" | "all";

export type Project = {
  projectId: string;
  projectName: string;
  projectHandle: string;
  profileImageUrl: string | null;
  timeWindow: TimeWindow;
  mindsharePct: number;
  totalEngagement: number;
  uniqueAuthors: number;
  avgEngagementPerAuthor: number;
  avgEngagementPerView: number;
  tweetsCount: number;
  momentumPct: number | null;
  lastUpdated: string;
};

export type Contributor = {
  userId: string;
  userHandle: string;
  profileImageUrl: string | null;
  contribScore: number;
  contribShare: number;
  rewardPoints: number;
  leaderboardRankDay: number;
  leaderboardRankTotal: number;
  gqsFlag: boolean;
  smartFollowers: number;
  followers: number;
  casualScore: number;
  hardcoreScore: number;
  shitposterScore: number;
  curatorScore: number;
  copyPastaScore: number;
  creativeScore: number;
};

export type MindshareStats = {
  totalContributors: number;
  totalMspEmitted: number;
  avgAttentionPerUser: number;
  activeContributors7d: number;
  activeContributors30d: number;
};
