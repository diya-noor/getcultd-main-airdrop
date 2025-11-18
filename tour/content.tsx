import React from "react";
import { Button } from "@/components/ui/button";
import { X } from "@/components/icons/x";
import { ArrowRight, Mail, Wallet } from "lucide-react";
import { Progress } from "@/components/ui/progress";

// ============ WELCOME STEP ============

// Left side text content
export const WelcomeContent = React.memo(() => (
  <>
    <p className="text-gray-200">
      You{"'"}re just steps away from earning real crypto rewards for supporting
      the projects you believe in.
    </p>

    <ul className="list-disc list-inside space-y-2 text-gray-200">
      <li>
        <strong className="text-white">🔗 Connect your X account</strong> — earn
        GRIND scores from your posts
      </li>
      <li>
        <strong className="text-white">👛 Connect your wallet</strong> — receive
        token drops
      </li>
      <li>
        <strong className="text-white">📩 Subscribe to GRIND alerts</strong> —
        stay ahead of campaigns and claim windows
      </li>
    </ul>

    <p className="text-amber-300 font-medium">
      🔥 Hundreds already earning. Time to claim your slice.
    </p>
  </>
));

WelcomeContent.displayName = "WelcomeContent";

// Right side visual content
export const WelcomeVisual = React.memo(() => (
  <div className="flex flex-col gap-4">
    <div className="grid grid-cols-2 items-center gap-3 pt-2">
      <Button variant="outline">
        <X /> Connect X
      </Button>
      <Button variant="outline">
        <Wallet /> Connect Wallet
      </Button>
    </div>
    <Button variant="outline">
      <Mail />
      Subscribe
    </Button>
    <div className="p-4 mt-3 rounded-lg bg-black/30 border border-gray-700/30">
      <div className="text-xs text-left text-gray-400 uppercase tracking-wider flex mb-2">
        Active Users
      </div>
      <div className="flex gap-2 items-center">
        <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center text-2xl">
          👨‍💻
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold text-white">2,458</span>
          <span className="text-xs text-gray-400">earning rewards today</span>
        </div>
      </div>
    </div>
  </div>
));

WelcomeVisual.displayName = "WelcomeVisual";

// ============ HOW IT WORKS STEP ============

// Left side text content
export const HowItWorksContent = React.memo(() => (
  <>
    <p className="text-gray-200">Here{"'"}s your daily grind:</p>

    <ul className="list-disc list-inside space-y-2 text-gray-200">
      <li>
        <strong className="text-white">💬 Post on X</strong> — tag project
        handles (and tokens, optionally)
      </li>
      <li>
        <strong className="text-white">📈 Earn GRIND Scores</strong> — based on
        content quality + engagement
      </li>
      <li>
        <strong className="text-white">🎁 Claim token rewards</strong> — based
        on your GRIND activity
      </li>
    </ul>

    <div className="bg-black/30 p-3 rounded-md mt-3">
      <p className="text-sm text-gray-300">
        <strong className="text-white">🧠 GRIND Score:</strong> A dynamic score
        measuring your impact across campaigns
      </p>
      <p className="text-sm text-gray-300 mt-1">
        <strong className="text-white">🧷 Handle:</strong> The X (Twitter)
        @username of a project (e.g. @GetCULTD)
      </p>
    </div>
  </>
));

HowItWorksContent.displayName = "HowItWorksContent";

// Right side visual content
export const HowItWorksVisual = React.memo(() => (
  <div className="rounded-md bg-black/20 flex justify-center">
    <div className="flex items-center">
      <div className="text-center px-4">
        <div className="bg-blue-500/20 p-3 rounded-full text-3xl">📝</div>
        <p className="text-base mt-1 text-gray-300">Post</p>
      </div>
      <div className="text-amber-400">
        <ArrowRight />
      </div>
      <div className="text-center px-4">
        <div className="bg-green-500/20 p-3 rounded-full text-3xl">📊</div>
        <p className="text-base mt-1 text-gray-300">Score</p>
      </div>
      <div className="text-amber-400">
        <ArrowRight />
      </div>
      <div className="text-center px-4">
        <div className="bg-purple-500/20 p-3 rounded-full text-3xl">🎁</div>
        <p className="text-base mt-1 text-gray-300">Reward</p>
      </div>
    </div>
  </div>
));

HowItWorksVisual.displayName = "HowItWorksVisual";

// ============ MAX REWARDS STEP ============

// Left side text content
export const MaxRewardsContent = React.memo(() => (
  <>
    <p className="text-gray-200">
      Want bigger scores and better token cuts? Here{"'"}s how:
    </p>

    <ul className="list-disc list-inside space-y-2 text-gray-200">
      <li>
        <strong className="text-white">📚 Study the project</strong> — WP, site,
        community
      </li>
      <li>
        <strong className="text-white">🧵 Drop quality tweets</strong> —
        valuable, on-brand, engaging
      </li>
      <li>
        <strong className="text-white">🔖 Add project tag</strong> — to your X
        bio
      </li>
      <li>
        <strong className="text-white">🔔 Follow the project</strong> — and join
        their Discord/Telegram
      </li>
    </ul>

    <div className="bg-amber-500/20 p-3 rounded-md mt-3">
      <p className="text-amber-300 font-medium">
        💡 Pro Tip: Quality {">"} Quantity. One banger thread beats 10 spammy
        tweets.
      </p>
    </div>
  </>
));

MaxRewardsContent.displayName = "MaxRewardsContent";

// Right side visual content
export const MaxRewardsVisual = React.memo(() => (
  <div className="rounded-xl bg-black/30 p-4 max-w-md border border-gray-800/60 hover:bg-black/40 transition-colors">
    <div className="flex items-start gap-3">
      {/* Avatar */}
      <div className="w-10 h-10 rounded-full bg-gray-700 shrink-0 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600"></div>
      </div>

      <div className="flex-1">
        {/* User info */}
        <div className="flex items-center gap-1 mb-0.5">
          <p className="font-bold text-white">CryptoInfluencer</p>
          <p className="text-gray-400 text-sm">@CryptoInfluencer</p>
          <span className="text-gray-500 mx-1">·</span>
          <p className="text-gray-500 text-sm">1h</p>
        </div>

        {/* Tweet content */}
        <p className="text-white mb-2">
          THREAD: 5 reasons why <span className="text-blue-400">@GetCULTD</span>{" "}
          is revolutionizing DeFi 🧵👇
        </p>

        {/* Engagement stats */}
        <div className="flex justify-between mt-2 text-sm text-gray-500">
          <div className="flex items-center gap-1 hover:text-blue-400 transition-colors cursor-pointer">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14.046 2.242l-4.148-.01h-.002c-4.374 0-7.8 3.427-7.8 7.802 0 4.098 3.186 7.206 7.465 7.37v3.828c0 .108.045.286.12.403.143.225.385.347.633.347.138 0 .277-.038.402-.118.264-.168 6.473-4.14 8.088-5.506 1.902-1.61 3.04-3.97 3.04-6.312v-.017c-.006-4.368-3.43-7.788-7.8-7.79zm3.787 12.972c-1.134.96-4.862 3.405-6.772 4.643V16.67c0-.414-.334-.75-.75-.75h-.395c-3.66 0-6.318-2.476-6.318-5.886 0-3.534 2.768-6.302 6.3-6.302l4.147.01h.002c3.532 0 6.3 2.766 6.302 6.296-.003 1.91-.942 3.844-2.514 5.176z" />
            </svg>
            <span>24</span>
          </div>
          <div className="flex items-center gap-1 hover:text-green-500 transition-colors cursor-pointer">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.77 15.67c-.292-.293-.767-.293-1.06 0l-2.22 2.22V7.65c0-2.068-1.683-3.75-3.75-3.75h-5.85c-.414 0-.75.336-.75.75s.336.75.75.75h5.85c1.24 0 2.25 1.01 2.25 2.25v10.24l-2.22-2.22c-.293-.293-.768-.293-1.06 0s-.294.768 0 1.06l3.5 3.5c.145.147.337.22.53.22s.383-.072.53-.22l3.5-3.5c.294-.292.294-.767 0-1.06zm-10.66 3.28H7.26c-1.24 0-2.25-1.01-2.25-2.25V6.46l2.22 2.22c.148.147.34.22.532.22s.384-.073.53-.22c.293-.293.293-.768 0-1.06l-3.5-3.5c-.293-.294-.768-.294-1.06 0l-3.5 3.5c-.294.292-.294.767 0 1.06s.767.293 1.06 0l2.22-2.22V16.7c0 2.068 1.683 3.75 3.75 3.75h5.85c.414 0 .75-.336.75-.75s-.336-.75-.75-.75z" />
            </svg>
            <span>36</span>
          </div>
          <div className="flex items-center gap-1 hover:text-pink-500 transition-colors cursor-pointer">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.638h-.014C9.403 21.59 1.95 14.856 1.95 8.478c0-3.064 2.525-5.754 5.403-5.754 2.29 0 3.83 1.58 4.646 2.73.813-1.148 2.353-2.73 4.644-2.73 2.88 0 5.404 2.69 5.404 5.755 0 6.376-7.454 13.11-10.037 13.157H12z" />
            </svg>
            <span>142</span>
          </div>
          <div className="flex items-center gap-1 hover:text-blue-400 transition-colors cursor-pointer">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.53 7.47l-5-5c-.293-.293-.768-.293-1.06 0l-5 5c-.294.293-.294.768 0 1.06s.767.294 1.06 0l3.72-3.72V15c0 .414.336.75.75.75s.75-.336.75-.75V4.81l3.72 3.72c.146.147.338.22.53.22s.384-.072.53-.22c.293-.293.293-.767 0-1.06z" />
              <path d="M19.708 21.944H4.292C3.028 21.944 2 20.916 2 19.652V14c0-.414.336-.75.75-.75s.75.336.75.75v5.652c0 .437.355.792.792.792h15.416c.437 0 .792-.355.792-.792V14c0-.414.336-.75.75-.75s.75.336.75.75v5.652c0 1.264-1.028 2.292-2.292 2.292z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
));

MaxRewardsVisual.displayName = "MaxRewardsVisual";

// ============ SCORING STEP ============

// Left side text content
export const ScoringContent = React.memo(() => (
  <>
    <ul className="list-disc list-inside space-y-2 text-gray-200">
      <li>
        <strong className="text-white">✅ Quality First</strong> — Unique, sharp
        posts {">"} spam
      </li>
      <li>
        <strong className="text-white">📣 Engagement Boosts Score</strong> —
        comments, reposts, likes
      </li>
      <li>
        <strong className="text-white">🧠 Influence Matters</strong> — more
        reach = more rewards
      </li>
    </ul>

    <div className="bg-black/30 p-3 rounded-md mt-3">
      <p className="text-sm text-gray-300">
        <strong className="text-white">ℹ️ GRIND Score</strong> = Calculated from
        post quality × reach × engagement × your influence
      </p>
    </div>

    <p className="text-xs text-gray-400 mt-3">
      🧮 Grind score and token allocations update dynamically every 24 hours.
    </p>
  </>
));

ScoringContent.displayName = "ScoringContent";

// Right side visual content
export const ScoringVisual = React.memo(() => (
  <div className="mt-4 space-y-4">
    <Progress value={65} />
    <div className="flex justify-between text-xs text-gray-400 mt-1">
      <span>0</span>
      <span>Your GRIND Score: 650</span>
      <span>1000+</span>
    </div>

    <div className="space-y-3 mt-6">
      <div className="flex justify-between items-center border-b border-gray-700/30 pb-2">
        <span className="text-gray-300">Post Quality</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              style={{
                height: "8px",
                width: "8px",
                borderRadius: "50%",
                backgroundColor: i <= 4 ? "#3b82f6" : "#374151",
              }}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-between items-center border-b border-gray-700/30 pb-2">
        <span className="text-gray-300">Engagement</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              style={{
                height: "8px",
                width: "8px",
                borderRadius: "50%",
                backgroundColor: i <= 3 ? "#3b82f6" : "#374151",
              }}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-gray-300">Influence</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              style={{
                height: "8px",
                width: "8px",
                borderRadius: "50%",
                backgroundColor: i <= 2 ? "#3b82f6" : "#374151",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  </div>
));

ScoringVisual.displayName = "ScoringVisual";

// ============ TOP GRINDERS STEP ============

// Left side text content
export const TopGrindersContent = React.memo(() => (
  <>
    <p className="text-gray-200">Want a taste of the leaderboard?</p>

    <ul className="list-disc list-inside space-y-2 text-gray-200">
      <li>
        <strong className="text-white">🔥 Top grinders are earning</strong> —
        $300–$500+ per campaign
      </li>
      <li>
        <strong className="text-white">🧠 Some get early access</strong> — to
        token launches
      </li>
      <li>
        <strong className="text-white">🏅 Higher GRIND score</strong> — bigger
        claim share, better perks
      </li>
    </ul>
  </>
));

TopGrindersContent.displayName = "TopGrindersContent";

// Right side visual content
export const TopGrindersVisual = React.memo(() => (
  <div className="mt-4 bg-black/20 p-3 rounded-md">
    <table className="w-full text-sm">
      <thead>
        <tr className="text-gray-400">
          <th style={{ textAlign: "left" }}>Rank</th>
          <th style={{ textAlign: "left" }}>Handle</th>
          <th style={{ textAlign: "right" }}>GRIND Score</th>
          <th style={{ textAlign: "right" }}>Reward</th>
        </tr>
      </thead>
      <tbody>
        <tr className="border-b border-gray-700/30">
          <td className="py-2">🥇</td>
          <td className="text-blue-400">@AlphaDeFiGuy</td>
          <td className="text-right text-amber-300">1280</td>
          <td className="text-right text-green-400">$475</td>
        </tr>
        <tr className="border-b border-gray-700/30">
          <td className="py-2">🥈</td>
          <td className="text-blue-400">@LunarGrindz</td>
          <td className="text-right text-amber-300">1070</td>
          <td className="text-right text-green-400">$390</td>
        </tr>
        <tr>
          <td className="py-2">🥉</td>
          <td className="text-blue-400">@ChainChad</td>
          <td className="text-right text-amber-300">960</td>
          <td className="text-right text-green-400">$340</td>
        </tr>
      </tbody>
    </table>
  </div>
));

TopGrindersVisual.displayName = "TopGrindersVisual";

// ============ STAY LEGIT STEP ============

// Left side text content
export const StayLegitContent = React.memo(() => (
  <>
    <p className="text-gray-200">Keep your grind clean and credible:</p>

    <ul className="list-disc list-inside space-y-2 text-gray-200">
      <li>
        <strong className="text-white">
          🎯 Tag only project-relevant X handle
        </strong>{" "}
        — don{"'"}t squeeze in more than 1
      </li>
      <li>
        <strong className="text-white">🐛 Avoid post spam</strong> — 50 tweets
        in 1 minute = 🚨
      </li>
      <li>
        <strong className="text-white">🔁 Don{"'"}t repeat yourself</strong> —
        no copy-paste loops
      </li>
    </ul>

    <p className="text-amber-300 font-medium mt-4">
      🔒 Stay human. Stay sharp. Stay rewarded.
    </p>
  </>
));

StayLegitContent.displayName = "StayLegitContent";

// Right side visual content
export const StayLegitVisual = React.memo(() => (
  <div className="flex gap-6 mt-4">
    <div className="flex-1 bg-red-500/20 p-3 rounded-md">
      <div className="flex items-center gap-2 mb-2">
        <div className="text-red-500 text-lg">🚫</div>
        <p className="text-xs text-red-300">SPAMMY POST</p>
      </div>
      <p className="text-xs text-gray-300">
        @user: Buy $TOKEN now!!! @project1 @project2 @project3 #moon #lambo #gem
      </p>
    </div>
    <div className="flex-1 bg-green-500/20 p-3 rounded-md">
      <div className="flex items-center gap-2 mb-2">
        <div className="text-green-500 text-lg">✅</div>
        <p className="text-xs text-green-300">QUALITY POST</p>
      </div>
      <p className="text-xs text-gray-300">
        @user: Just explored @GetCULTD{"'"}s tokenomics. Love how they{"'"}re
        solving the liquidity problem with...
      </p>
    </div>
  </div>
));

StayLegitVisual.displayName = "StayLegitVisual";
