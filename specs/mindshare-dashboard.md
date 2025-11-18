## **⚡ CULTD Context**

The **Mindshare Dashboard** is a core component and measures how much verified attention each Web3 project captures on X, quantifying real human engagement rather than vanity metrics.

By transforming authentic social traction into measurable data, this dashboard forms the foundation of the **CULTD Mindshare Index** — the industry benchmark for _verified attention as capital_.

Future versions will integrate on-chain activity to show how attention translates into adoption, TVL, and trading volume. The dashboard updates daily using rolling 1-day, 7-day, and 30-day windows to reflect live attention shifts on X.

## **1. 🎯 Purpose**

To provide a standardized, data-driven way to measure how much attention and engagement each project receives on X, compared to others or the wider conversation.

The **Mindshare Score** quantifies this as a percentage of total engagement within defined time windows, incorporating:

- Engagement quality (likes, comments, retweets)
- Audience exposure (views)
- Unique participation (distinct authors)
- Rolling-window freshness (daily updated attention)

## **2. 🧩 Scope**

**In Scope**

- Aggregation of tweets mentioning tracked projects by (see 4.1 Data Inputs for details):
  - 1. grinders,
  - 2. yappers,
  - 3. project’s handle based
- Measure project-level Mindshare (% of attention captured).
- Measure contributor-level impact (each user’s % contribution to project Mindshare).
- Protocol-wide rewards (points or capped $CULTD) independent of GrindFi campaigns.
- Visualize both **Project Mindshare** and **Contributor Leaderboard**.
- Rolling windows (1d/7d/30d/4m/1y/All-time)

**Out of Scope**

- Sentiment analysis (planned for v2)
- Cross-platform mindshare (only X data in v1)

## **3. 🧠 Definitions**

| Term                           | Definition                                                                                                     |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| **Mindshare**                  | Percentage of total engagement a project receives relative to all tracked projects within a given time window. |
| **Engagement Score**           | Weighted measure of tweet-level activity (likes, retweets, comments, views).                                   |
| **Unique Authors**             | Number of distinct X accounts posting or engaging with tweets mentioning the project.                          |
| **Impression Normalization**   | Adjustment of engagement by total view count to account for audience reach differences.                        |
| **Time Window**                | Defined aggregation range: 7 days, 30 days, 4 months (≈120 days), 1 year (≈365 days), all time.                |
| **Engagement Score (Eₜ)**      | Weighted sum of tweet activity: (1×Likes + 2×Retweets + 3×Comments + 0.0015×Views).                            |
| **Normalized Engagement (eₜ)** | Eₜ / (Viewsₜ + ε), adjusts for audience size.                                                                  |
| **Author Weighting (aₜ)**      | eₜ / √(tweets_by_author) — prevents spam by frequent posters.                                                  |
| **Tweet Contribution (cₜ,ₚ)**  | If multiple projects are mentioned, split aₜ by mention weights.                                               |
| **Project Raw Score (Rₚ)**     | Σ cₜ,ₚ over all tweets mentioning project p.                                                                   |
| **Project Mindshare (MSₚ)**    | Rₚ / ΣR_all × 100. Percentage of verified attention captured by project p.                                     |
| **Contributor Score (CSᵤ)**    | Σ aₜ for all tweets posted by user u (across all projects).                                                    |
| **Contributor Share (Sᵤ)**     | CSᵤ / ΣCS_all. User’s relative share of total verified attention.                                              |
| **Mindshare Points (MSP)**     | Protocol-wide reputation points earned daily based on Sᵤ. Convertible to $CULTD in future.                     |

## **4. ⚙️ Functional Requirements**

### **4.1 Data Inputs**

| Source                                                    | Notes                          |
| --------------------------------------------------------- | ------------------------------ |
| [Twitter API](https://twitterapi.io/dashboard) + grinders | **Current behavior (GrindFi)** |

• We currently collect only tweets that mention **specific X handles of GrindFi campaign clients**. Only tweets **from registered grinders** are included.
**New behavior (Mindshare)**
• For Mindshare, we need to collect **all tweets from grinder** that mention **any project X handles**, regardless of whether those projects have launched GrindFi campaigns or not.
• Apply Grinder Gate System (GGS) and don’t count <35 points. |
| [Twitter API](https://twitterapi.io/dashboard) + Yapper list | **Yapper List**
• A list of X accounts (participants) whose tweets we want to track.
• These users **may or may not be registered grinders** on the dApp.
• **When a user registers in the dApp**, they are automatically **removed from the Yapper list** and start being treated as a **grinder** instead.
• Apply Grinder Gate System (GGS) and don’t count <35 points.
Assuming this endpoint for this source: https://docs.twitterapi.io/api-reference/endpoint/get_user_last_tweets with `"isReply": false` |
| [Twitter API](https://twitterapi.io/dashboard) + Project list | **Project List**
• A list of X handles (projects) whose mentions we want to capture. Projects in this list **can be GrindFi clients or not** (i.e., any project relevant to Mindshare tracking).
Assuming this endpoint for this source: https://docs.twitterapi.io/api-reference/endpoint/get_user_mention with sinceTime and untilTime (previous 24 hours) and `"isReply": false`
**Blocked Projects List**
• A configurable exclusion list of X handles that should **never be included** in Mindshare tracking. Used for **personal accounts and other irrelevant handles**. |

### **4.2 Core Metric Calculation**

### **Per-tweet scoring**

1. EtEt → 2) etet → 3) atat → 4) split across projects ct,pct,p (multi-mention weights).

   Then aggregate to project Rp,WRp,W → normalize to MSp,WMSp,W.

### **Contributor layer**

- **Quality gate score GQS threshold** (default 35) to reduce bot/low-quality accounts.
- **TSGS top-N** (default 4) to score only impactful tweets per user/day.

For each user u:

- Compute CSu,p,WCSu,p,W and UMSu,p,WUMSu,p,W inside each project p.
- Compute **global** GMSu,WGMSu,W = Σ over projects of MSp,W⋅UMSu,p,WMSp,W⋅UMSu,p,W.
  This binds _where_ attention flows (project MS) to _who_ created it (user UMS).

**Step 1 – Weighted Engagement per Tweet**

Eₜ = (1×Likes) + (2×Retweets) + (3×Comments) + (0.0015×Views)

Balances depth & reach.

**Step 2 – Impression Normalization**

eₜ = Eₜ / (Viewsₜ + ε). , where ε=1

Converts engagement into _engagement per impression_, allowing fair comparison between large and small accounts.

**Step 3 – Author Weighting**

aₜ = eₜ / √(n_a(t),W) ]

or aₜ = eₜ / √(tweets_by_author_in_window)

Let n be the number of tweets authored by the same author as t within window

Reduces dominance by prolific users posting excessively.

**Step 4 – Project contribution per tweet**

cₜ,ₚ = aₜ × wₜ,ₚ,

If a tweet mentions multiple projects, split by weights.

**Step 5 – Aggregate to Project Level**

Rₚ = Σ cₜ,ₚ

**Step 6 – Normalize to Mindshare**

MSₚ = Rₚ / Σ R_all_projects × 100

**Step 7 – Contributor Raw Score (user u → project p)**

CSᵤ = Σ aₜ

Sᵤ = CSᵤ / Σ CS_all

---

### **4.3 Time Windows**

Compute metrics over:

- 1 day
- 7 days (short-term buzz)
- 30 days (monthly performance)
- 4 months (quarterly attention)
- 1 year (annual share)
- All-time (historical dominance)

Each window aggregates tweets by `created_at`.

### **4.4 Outputs**

**Project-Level Output**

| Field                     | Description                              |
| ------------------------- | ---------------------------------------- |
| project_name              | Project identifier                       |
| time_window               | {1d, 7d, 30d, 4m, 1y, all}               |
| mindshare_pct             | Normalized % of total engagement         |
| total_engagement          | Sum of weighted engagements              |
| unique_authors            | Distinct author_ids                      |
| avg_engagement_per_author | total_engagement / unique_authors        |
| avg_engagement_per_view   | total_engagement / total_views           |
| tweets_count              | Number of tweets analyzed                |
| momentum_pct (new)        | % change vs. previous period (7d vs 30d) |
| last_updated              | Timestamp                                |

### **Contributor-Level Output**

| Field                  | Description                       |
| ---------------------- | --------------------------------- |
| user_id                | Unique identifier                 |
| user_handle            | X handle                          |
| contrib_score (CSᵤ)    | Raw weighted attention score      |
| contrib_share (Sᵤ)     | Share of total verified attention |
| reward_points          | MSP earned                        |
| leaderboard_rank_day   | Daily rank on a given day         |
| leaderboard_rank_total | Total rank                        |
| gqs_flag               | Quality pass indicator            |

## **5. Contributor Mindshare Score (CMS)**

### **5.1 Purpose**

To reward users for creating authentic attention - regardless of which projects they mention.

### **5.2 Reward Units**

- **Mindshare Points (MSP):** default, off-chain, reputation-based.
- **NOTE: Mindshare Points impact the Streak League** thus \***\*getting any points in the Mindshare will keep the Streak going (so both GrindFi and Mindshare points contribute towards Streak) **for registered dApp users** (not for the yapper list users)**.\*\*
- **Mindshare Points (MSP)** are awarded to registered dApp users and yappers from the list alike. when yappers from the list become registered dApp users, they are simply deleted from the paper list.

### **5.3 Logic**

**Define daily pool**

```
Pool_points = 30,000 MSP
```

**Reward allocation**

```
Rewardᵤ = Sᵤ × Pool_points
```

Each contributor earns a share of the daily pool proportional to their verified attention share (Sᵤ).

### **5.4 Safeguards**

- **Max cap:** 3% of daily pool per user.
- **Min threshold:** must have ≥0.1% of total verified attention.
- **Quality Boost:** users with GGS ≥ 60 get +10%.
- **Streak Boost:** users with Streak ≥ 30 get +10%.

## **6. 📊 Dashboard / Visualization Requirements**

**Project View:**

- **Heatmap chart:** Mindshare trend over time per project (1d, 7d, 30d, etc).
  - Top 20
  - Top 21 - 50
  - Top 51 - 100
- **Heatmap cards:**
  - % of the mindshare
  - Total engagement
  - Unique authors
  - Engagement per view
  - Engagement growth vs. last window
  - Momentum indicator.

**Contributor View:**

- **Leaderboard:** Top contributors by **Mindshare Points (MSP)**.
- **Filters:** by project, by timeframe (1d, 7d, 30d, all-time).
- **KPI cards:** Total contributors, total MSP emitted, avg attention/user.
- **Drill-down:** User → top tweets driving attention.
- Kaito example (https://yaps.kaito.ai/pre-tge):

## **6. 🧩 🧪 Validation / QA**

- Spot-check engagement totals vs. raw data
- Confirm sum of mindshare ≈ 100 per window
- Verify time-window slicing logic (rolling windows)
- Confirm unique author counts via distinct author_id

## **7. ✅ Acceptance Criteria**

| Criterion                                    | Metric |
| -------------------------------------------- | ------ |
| Mindshare totals ≈ 100% per window           | ✅     |
| Total contributor shares ≈ 100%              | ✅     |
| Reward pool fully distributed                | ✅     |
| Grinder Quality Score (GQS) is applied       | ✅     |
| Engagement totals match raw data             | ✅     |
| Unique author counts valid                   | ✅     |
| Author normalization applied correctly       | ✅     |
| Daily rolling-window refresh implemented     | ✅     |
| Impression-normalized engagement validated   | ✅     |
| All five time windows computed automatically | ✅     |
| Dashboard visualizes momentum & comparisons  | ✅     |
