export type Campaign = {
  uuid: string;
  id: string;
  name: string;
  projectHandle: string;
  tokenTicker: string;
  projectWebsite: string;
  projectTelegram: string;
  projectDiscord: string;
  projectInstagram: string;
  projectTikTok: string;
  projectYouTube: string;
  projectWhitepaper: string;
  projectLitepaper: string;
  keyProfiles: string[];
  keyArticles: string[];
  totalAllocated: number;
  keywords: string[];
  displayTelegramToCommunity: boolean;
  displayDiscordToCommunity: boolean;
  displayWhitepaperToCommunity: boolean;
  displayLitepaperToCommunity: boolean;
  displayKeyProfilesToCommunity: boolean;
  displayKeyArticlesToCommunity: boolean;
  rewardCurrency: string;
  tokenCurrencySymbol: string | null;
  startDate: Date;
  durationDays: number;
  dailyTokenRewardPool: number;
  rewardedPostsPerUserPerDay: number;
  budgetCap: number;
  campaignAdmin: CampaignAdmin;
  archivedOn: Date | null;
  aiPostingEnabled: boolean;
  goals: string[];
  vision: string;
  mission: string;
  brandVoiceOrTone: string;
  ctaExamples: string[];
  prohibitedTopicsOrWords: string[];
  aiGeneratedPostMin: number;
  aiGeneratedPostMax: number;
  version: string;
  clientAiPostingEnabled: boolean;
  postingWindows: string[];
  referralCodeId: string | null;
  createdOn: Date;
  updatedOn: Date;
  referralRewardedAt: Date | null;
  participantCount: number;
  totalAllocatedToken: number;
  isPreTge: string | null;
  tgeAnticipatedYear: number | null;
  tgeAnticipatedMonth: number | null;
  liveTokenNetwork: string | null;
  liveTokenAddress: string | null;
  rewardLimit: number | null;
};

export type CampaignAdmin = {
  uuid: string;
  firstName: string;
  lastName: string;
  walletAddress: string;
  twitterUsername: string;
  twitterUserBio: string | null;
  followingCount: number | null;
  followersCount: number | null;
  profileImageUrl: string;
  twitterUserBioUpdatedAt: Date | null;
  twitterUserId: string;
  email: string;
  emailVerifiedOn: Date;
  role: string;
  createdOn: Date;
  updatedOn: Date;
};

export type JoinedCampaigns = {
  id: string;
  participant: Participant;
  campaign: Campaign;
  isFlagged: boolean;
  flaggedReason: string | null;
  flaggedOn: string | null;
  flaggedCount: number;
  isBanned: boolean;
  createdOn: string;
  updatedOn: string;
  totalEarnedTokens: number;
  pendingTokensForWithdraw: number;
  withdrawnTokens: number;
  availableTokensForWithdraw: number;
  totalEarnedPoints: number;
  totalActions: number;
};
export type LeaderboardTop3 = {
  rank: number;
  twitterUsername: string;
  totalActions: number;
  totalEarnedPoints: number;
  totalEarnedTokens: number;
};

export type Winner = {
  daysRemaining: number;
  totalActions: number;
  totalEarnedPoints: number;
  totalEarnedTokens: number;
  user: {
    twitterUsername: string;
    followersCount: number;
  };
};

export type Participant = {
  uuid: string;
  participantId: string;
  campaignId: string;
  flaggedReason: string | null;
  flaggedOn: string | null;
  flaggedCount: number;
  user: User;
};

export type User = {
  uuid: string;
  firstName: string;
  lastName: string;
  walletAddress: string | null;
  twitterUsername: string;
  twitterUserBio: string;
  followersCount: number;
  followingCount: number;
  twitterUserId: string;
  email: string | null;
  role: string;
};

export type WithdrawRequest = {
  amount: number;
  status: string;
  campaignName: string;
};

// Simplified campaign type for "all campaigns" endpoint
export type CampaignSummary = {
  uuid: string;
  name: string;
  projectHandle: string;
  participantCount: number;
  status: string;
  dailyTokenRewardPool: number;
  totalAllocated: number;
  daysRemaining: number;
  startDate: Date;
  endDate: Date;
  tokenTicker: string;
  rewardCurrency: string;
  version: string;
  clientAiPostingEnabled: boolean;
  postingWindows: string[];
  profileImage: string;
  projectTelegram: string;
  projectDiscord: string;
  projectInstagram: string;
  projectTikTok: string;
  projectYouTube: string;
  projectWhitepaper: string;
  projectLitepaper: string;
  keyProfiles: string[];
  keyArticles: string[];
  keywords: string[];
  displayTelegramToCommunity: boolean;
  displayDiscordToCommunity: boolean;
  displayWhitepaperToCommunity: boolean;
  displayLitepaperToCommunity: boolean;
  displayKeyProfilesToCommunity: boolean;
  displayKeyArticlesToCommunity: boolean;
};

// API Response wrapper
export type ApiResponse<T> = {
  status: "successful" | "error";
  error?: string;
  data: T;
  metadata?: Record<string, unknown>;
};

// Leaderboard DTOs
export type LeaderboardSortBy =
  | "score"
  | "week_delta"
  | "month_delta"
  | "points"
  | "actions";

export type LeaderboardSortOrder = "asc" | "desc";

export type LeaderboardUser = {
  twitterUserId: string;
  username: string | null;
  profileImageUrl: string | null;
  score: number;
  scoreMonthDelta: number;
  scoreWeekDelta: number;
  totalActions: number;
  earnedPoints: number;
  actionsMonthDelta: number;
  actionsWeekDelta: number;
  pointsWeekDelta: number;
  pointsMonthDelta: number;
};

export type LeaderboardSorting = {
  sort_by: LeaderboardSortBy;
  sort_order: LeaderboardSortOrder;
};

export type LeaderboardResponseData = {
  users: LeaderboardUser[];
  sorting: LeaderboardSorting;
};

export type LeaderboardQueryParams = {
  sort_by?: LeaderboardSortBy;
  sort_order?: LeaderboardSortOrder;
  page?: number;
  page_size?: number;
};

export type LeaderboardResponse = ApiResponse<LeaderboardResponseData>;

// Referral DTOs
export type MyReferralCodeResponseDto = {
  code: string;
  link: string;
};

export type ReferralStatsResponseDto = {
  referralCode: string;
  qualifiedReferrals: number;
  totalEarned: number;
  claimableBalance: number;
  totalUserSignups: number;
  qualifiedUsers: number;
  totalProjectSignups: number;
  subscribedProjects: number;
  rewardPerUser: number;
  rewardPerProject: number;
};

export type ReferralRewardHistoryDto = {
  amount: number;
  id: string;
  rewardType: "app_user" | "dapp_user";
  status: "pending" | "withdraw_requested" | "disbursed";
  referredUserName?: string;
  rewardDisbursedAt?: Date;
  withdrawRequestedAt?: Date;
};

export type ReferralRewardsResponseDto = {
  disbursedRewards: number;
  pendingRewards: number;
  requestedRewards: number;
  rewardsHistory: ReferralRewardHistoryDto[];
  totalEarned: number;
};

export type StreaksCalendarResponse = {
  month: string;
  participationDays: string[];
  freezerDays: string[];
  totalFreezersAvailable?: number; // TODO: Should be required once API is updated
  currentMonthStreak: {
    daysGround: number;
    status: string;
    totalDaysInMonth: number;
  };
};

export type StreakInventoryResponse = {
  freezers: {
    available: number;
    earned: number;
    used: number;
  };
  tokens: {
    available: number;
    earned: number;
    claimed: number;
  };
  specialRewards: Array<{
    reward: string;
    earnedOn: string;
    active: boolean;
  }>;
};

export type StreakMeResponse = {
  currentStreak: {
    dayCount: number;
    fromDate: string;
    toDate: string;
    isActive: boolean;
  } | null;
  nextMilestone: {
    dayCount: number;
    reward: string;
    daysRemaining: number;
    freezerCount: number | null;
  } | null;
  availableFreezers: number;
  totalStreakDays: number;
};

export type StreakMilestone = {
  dayCount: number;
  reward: string;
  achievedOn: string | null;
  freezerCount: number | null;
};

export type StreakMilestonesResponse = {
  achieved: StreakMilestone[];
  upcoming: StreakMilestone[];
};

export type StreakLeaderboardEntry = {
  userId: string;
  username: string | null;
  currentStreak: number;
  rank: number;
  badge: string | null;
};

export type StreakLeaderboardResponse = {
  topStreaks: StreakLeaderboardEntry[];
  userRank: number | null;
};

export type UltimatePoolStat = {
  day: number;
  date: string;
  pool: number;
  ultimatePool: number;
};

export type UltimatePoolStatsResponse = {
  status: "successful" | "error";
  error: string | null;
  data: {
    data: UltimatePoolStat[];
    totalAllocatedToDate: number;
    ultimateBonusDailyPercentage: number;
    ultimateBonusParticipants: number;
    totalAllocatedUltimateRewardToDate: number;
    totalAllocatedDailyRewardToDate: number;
  };
  metadata: null;
};

export type MindshareContributor = {
  twitterUserId: string;
  twitterHandle: string;
  profileImageUrl: string | null;
  platformUserId: string | null;
  contributorRawScore: number;
  globalMindsharePercentage: number;
  projectMindsharePercentage: number | null;
  rewardPoints: number;
  rank: number;
};

export type MindshareContributorsResponse = {
  calculatedAt: string;
  total: string;
  contributors: MindshareContributor[];
};

export type MindshareContributorProject = {
  projectId: string;
  projectHandle: string;
  contributorRawScore: number;
  projectMindsharePercentage: number;
  rewardPoints: number;
};

export type MindshareContributorDetailsResponse = {
  twitterUserId: string;
  twitterHandle: string;
  profileImageUrl: string | null;
  platformUserId: string | null;
  timeWindow: string;
  totalContributorScore: number;
  totalRewardPoints: number;
  projects: MindshareContributorProject[];
  calculatedAt: string;
};

export type MindshareProjectMention = {
  projectId: string;
  projectHandle: string;
  contribution: number;
};

export type MindshareContributorTweet = {
  tweetId: string;
  text: string;
  createdAt: string;
  engagementScore: number;
  normalizedEngagement: number;
  authorWeight: number;
  projectMentions: MindshareProjectMention[];
  likes: number;
  retweets: number;
  replies: number;
  views: number;
};

export type MindshareContributorTweetsResponse = {
  twitterUserId: string;
  twitterHandle: string;
  profileImageUrl: string | null;
  timeWindow: string;
  calculatedAt: string;
  total: string;
  tweets: MindshareContributorTweet[];
};

export type MindshareHeatmapProject = {
  projectId: string;
  projectHandle: string;
  profileImageUrl: string | null;
  mindsharePercentage: number;
  totalEngagement: number;
  uniqueAuthors: number;
  tweetsCount: number;
  averageEngagementPerAuthor: number;
  averageEngagementPerView: number;
  momentumPercentage: number;
  rank: number;
};

export type MindshareHeatmapBucket = {
  rankStart: number;
  rankEnd: number;
  projects: MindshareHeatmapProject[];
};

export type MindshareHeatmapResponse = {
  calculatedAt: string;
  timeWindow: string;
  buckets: MindshareHeatmapBucket[];
};

export type MindshareStatsResponse = {
  timeWindow: string;
  calculatedAt: string;
  totalContributors: number;
  totalProjects: number;
  totalRewardPoints: number;
  averageAttentionPerContributor: number;
};

export type MindshareProject = {
  projectId: string;
  projectHandle: string;
  profileImageUrl: string | null;
  mindsharePercentage: number;
  totalEngagement: number;
  uniqueAuthors: number;
  tweetsCount: number;
  averageEngagementPerAuthor: number;
  averageEngagementPerView: number;
  momentumPercentage: number;
};

export type MindshareProjectsResponse = {
  calculatedAt: string;
  total: string;
  projects: MindshareProject[];
};

export type MindshareProjectWindow = {
  projectId: string;
  projectHandle: string;
  profileImageUrl: string | null;
  mindsharePercentage: number;
  totalEngagement: number;
  uniqueAuthors: number;
  tweetsCount: number;
  averageEngagementPerAuthor: number;
  averageEngagementPerView: number;
  momentumPercentage: number;
  timeWindow: string;
};

export type MindshareProjectDetailsResponse = {
  projectId: string;
  projectHandle: string;
  windows: MindshareProjectWindow[];
};

export type Tweet = {
  id: string;
  twitterUserId: string;
  text: string;
  createdAt: string;
  isReply: boolean;
  retweetCount: number;
  replyCount: number;
  likeCount: number;
  quoteCount: number;
  viewCount: number;
  authorUsername: string;
  authorProfileImageUrl: string;
  authorFollowersCount: number;
  authorFollowingCount: number;
  url: string;
  twitterUrl: string;
  source: string;
  lang: string;
};

export type TweetsResponse = {
  status: "successful" | "error";
  error: string | null;
  data: Tweet[];
  metadata: {
    pagination: {
      page: number;
      pageSize: number;
      total: number;
    };
  };
};
