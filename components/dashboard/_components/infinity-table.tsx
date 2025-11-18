"use client";

import { Campaign, LeaderboardTop3 } from "@/app/types";
import { useGetInfinityBoard } from "@/hooks/get-infinity-board";
import { getCurrencyDisplay, formatTokenAmount } from "@/lib/campaign";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { useEffect, useMemo, useRef, useState, useCallback, memo } from "react";
import Image from "next/image";
import { useMe } from "@/hooks/get-me";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";

interface InfinityTableProps {
  campaign: Campaign;
}

const columnHelper = createColumnHelper<LeaderboardTop3>();

export default function InfinityTable({ campaign }: InfinityTableProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const tableSentinelRef = useRef<HTMLTableRowElement>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false,
  );

  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useGetInfinityBoard(campaign.id);

  // Flatten all pages into a single array
  const infiniteLeaderBoard = useMemo(
    () => data?.pages.flatMap((page) => page.data) || [],
    [data?.pages],
  );

  // Current user (for pinning "my rank")
  const { data: meData } = useMe();
  const myHandle = meData?.data?.twitterUsername?.toLowerCase();
  const myEntry = useMemo(
    () =>
      infiniteLeaderBoard.find(
        (item: LeaderboardTop3) =>
          item.twitterUsername?.toLowerCase() === (myHandle || ""),
      ) as LeaderboardTop3 | undefined,
    [infiniteLeaderBoard, myHandle],
  );
  const otherEntries = useMemo(
    () =>
      myEntry
        ? infiniteLeaderBoard.filter(
            (item: LeaderboardTop3) =>
              item.twitterUsername?.toLowerCase() !== (myHandle || ""),
          )
        : infiniteLeaderBoard,
    [infiniteLeaderBoard, myEntry, myHandle],
  );

  // Ensure my entry is fetched even if it's not in the first page(s)
  const autoFetchAttemptsRef = useRef(0);
  const MAX_AUTO_FETCH_ATTEMPTS = 10;

  useEffect(() => {
    if (!myHandle) return;
    if (myEntry) return; // already found
    if (!hasNextPage) return; // no more pages
    if (isFetchingNextPage) return; // wait for ongoing fetch
    if (autoFetchAttemptsRef.current >= MAX_AUTO_FETCH_ATTEMPTS) return; // safety cap

    autoFetchAttemptsRef.current += 1;
    fetchNextPage().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [myEntry, myHandle, hasNextPage, isFetchingNextPage]);

  const getRankBadgeClasses = useCallback((rank: number) => {
    if (rank <= 3)
      return "bg-gradient-to-br from-yellow-300 to-yellow-500 text-black"; // Top 1-3: Gold (brighter)
    if (rank <= 10)
      return "bg-gradient-to-br from-zinc-200 to-zinc-400 text-black"; // Top 4-10: Silver
    if (rank <= 20)
      return "bg-gradient-to-br from-[#8B5E34] to-[#6B4423] text-white"; // Top 11-20: Bronze (darker)
    return "bg-white/10 text-white";
  }, []);

  const getRankTextSize = useCallback((rank: number) => {
    if (rank <= 3) return "text-2xl"; // Top 1-3 larger
    if (rank <= 10) return "text-xl"; // Top 4-10 slightly large
    if (rank <= 20) return "text-lg"; // Top 11-20 medium
    return "text-base";
  }, []);

  const columns = useMemo(
    () => [
      columnHelper.accessor("rank", {
        header: "Rank",
        cell: (info) => {
          const rank = info.getValue();
          const badgeClasses = getRankBadgeClasses(rank);
          const textSize = getRankTextSize(rank);
          return (
            <div className="flex items-center justify-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center justify-center w-10 h-10 rounded-full font-extrabold",
                  badgeClasses,
                  textSize,
                )}
              >
                {rank}
              </span>
            </div>
          );
        },
      }),
      columnHelper.accessor("twitterUsername", {
        header: "Ambassador",
        cell: (info) => {
          const username = info.getValue();
          return (
            <div className="flex items-center justify-center gap-3 hover:underline">
              <Image
                src={`https://unavatar.io/x/${username}`}
                alt={username}
                width={32}
                height={32}
                className="rounded-full object-cover w-8 h-8"
              />
              <div className="flex flex-col items-center">
                <span className="text-white font-semibold">@{username}</span>
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor("totalActions", {
        header: "Total Actions",
        cell: (info) => info.getValue() || 0,
      }),
      columnHelper.accessor("totalEarnedPoints", {
        header: "Total Scores",
        cell: (info) => info.getValue().toFixed(0),
      }),
      columnHelper.accessor(
        (row) => ({
          tokens: row.totalEarnedTokens,
          ticker: campaign.tokenTicker,
          currency: campaign.rewardCurrency,
        }),
        {
          id: "totalRewards",
          header: "Total Rewards",
          cell: (info) => {
            const { tokens, ticker, currency } = info.getValue();
            return (
              <>
                {formatTokenAmount(tokens, ticker, currency)}{" "}
                <span className="text-muted-foreground font-light">
                  {getCurrencyDisplay(ticker, currency)}
                </span>
              </>
            );
          },
        },
      ),
    ],
    [
      campaign.tokenTicker,
      campaign.rewardCurrency,
      getRankBadgeClasses,
      getRankTextSize,
    ],
  );

  const table = useReactTable({
    data: otherEntries,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  // Set up Intersection Observer for infinite scroll
  const fetchNextPageRef = useRef(fetchNextPage);
  useEffect(() => {
    fetchNextPageRef.current = fetchNextPage;
  }, [fetchNextPage]);

  useEffect(() => {
    if (!hasNextPage) return;

    // Use the appropriate sentinel based on the view
    const currentSentinel = isMobile
      ? sentinelRef.current
      : tableSentinelRef.current;

    if (!currentSentinel) return;

    let isFetching = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (entry.isIntersecting && !isFetching && hasNextPage) {
          isFetching = true;
          fetchNextPageRef.current().finally(() => {
            isFetching = false;
          });
        }
      },
      {
        root: null,
        rootMargin: "100px",
        threshold: 0.1,
      },
    );

    observer.observe(currentSentinel);

    return () => {
      observer.unobserve(currentSentinel);
    };
  }, [hasNextPage, isMobile]);

  // Detect mobile screen sizes with debounce
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const checkIfMobile = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsMobile(window.innerWidth < 768);
      }, 150);
    };

    window.addEventListener("resize", checkIfMobile);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", checkIfMobile);
    };
  }, []);

  // Desktop view with TanStack Table
  if (!isMobile) {
    return (
      <div className="overflow-x-auto">
        <table className="dark text-white border-collapse min-w-full">
          <thead className="before:hidden">
            <tr className="z-10 relative border-b rounded-t-[48px] bg-none webkit-after-mb-12 text-center text-[#B5B1B1] font-normal text-sm bg-transparent after:content-[''] after:absolute after:inset-0 after:border after:border-border after:border-b-0 after:rounded-t-[48px] after: after:z-10">
              {table.getHeaderGroups().map((headerGroup) =>
                headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className={cn(
                      "py-6 px-6",
                      header.id === "rank" && "border-r",
                      header.id === "twitterUsername" && "border-r",
                      header.id === "totalActions" && "border-r",
                      header.id === "totalEarnedPoints" && "border-r",
                    )}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                  </th>
                )),
              )}
            </tr>
          </thead>
          <tbody className="self-stretch">
            {/* Pinned: My Rank */}
            {!isLoading && myEntry && (
              <tr
                key={`me-${myEntry.rank}`}
                className="text-center font-bold rounded-full z-40 relative after:absolute after:inset-0 after:rounded-xl after:border-2 after:border-[#9747FF] after:pointer-events-none"
                aria-label="Your rank"
              >
                <td
                  className={cn(
                    "relative before:absolute before:top-0 before:left-0 before:h-full before:w-full before:border before:border-border before:border-t-0 before:border-r-0 before:border-b-0  before: before:bg-transparent before:content-['']",
                    "border-r py-6",
                  )}
                >
                  <div className="flex items-center justify-center gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center justify-center w-10 h-10 rounded-full font-extrabold",
                        getRankBadgeClasses(myEntry.rank),
                        getRankTextSize(myEntry.rank),
                      )}
                    >
                      {myEntry.rank}
                    </span>
                  </div>
                </td>
                <td
                  onClick={() =>
                    window.open(
                      `https://x.com/${myEntry.twitterUsername}`,
                      "_blank",
                    )
                  }
                  className={cn(
                    "relative cursor-pointer hover:underline before:absolute before:top-0 before:left-0 before:h-full before:w-full before:border-0 before:border-border before:pointer-events-none before:bg-transparent before:content-['']",
                    "border-r py-6",
                  )}
                >
                  <div className="flex items-center justify-center gap-3">
                    <Image
                      src={`https://unavatar.io/x/${myEntry.twitterUsername}`}
                      alt={myEntry.twitterUsername}
                      width={32}
                      height={32}
                      className="rounded-full object-cover w-8 h-8"
                    />
                    <div className="flex flex-col items-center">
                      <span className="text-white font-semibold">
                        @{myEntry.twitterUsername}
                      </span>
                    </div>
                  </div>
                </td>
                <td className={cn("border-r py-6")}>
                  {myEntry.totalActions || 0}
                </td>
                <td className={cn("border-r py-6")}>
                  {myEntry.totalEarnedPoints.toFixed(0)}
                </td>
                <td className={cn("border-l py-6")}>
                  {formatTokenAmount(
                    myEntry.totalEarnedTokens,
                    campaign.tokenTicker,
                    campaign.rewardCurrency,
                  )}{" "}
                  <span className="text-muted-foreground font-light">
                    {getCurrencyDisplay(
                      campaign.tokenTicker,
                      campaign.rewardCurrency,
                    )}
                  </span>
                </td>
              </tr>
            )}
            {isLoading && infiniteLeaderBoard.length === 0 && (
              <tr className="z-10 relative">
                <td colSpan={5} className="py-6">
                  <div className="flex justify-center items-center gap-3">
                    <div className="w-full h-full flex justify-center items-center">
                      <Spinner className="h-12 w-12 text-[#9747ff]" />
                    </div>
                  </div>
                </td>
              </tr>
            )}
            {!isLoading && infiniteLeaderBoard.length === 0 && (
              <tr className="z-10 relative">
                <td colSpan={5} className="py-10">
                  <Empty className="border-0">
                    <EmptyHeader>
                      <EmptyTitle>No participants yet</EmptyTitle>
                    </EmptyHeader>
                  </Empty>
                </td>
              </tr>
            )}
            {table.getRowModel().rows.map((row, index) => {
              const isLastRow = index === otherEntries.length - 1;
              const cells = row.getVisibleCells();
              const cellsLength = cells.length;

              return (
                <tr
                  key={row.id}
                  className="text-center font-bold rounded-full z-40 relative"
                >
                  {cells.map((cell, cellIndex) => {
                    const isFirstCell = cellIndex === 0;
                    const isLastCell = cellIndex === cellsLength - 1;
                    const isAmbassadorCell =
                      cell.column.id === "twitterUsername";
                    const username = isAmbassadorCell
                      ? (cell.row.original as LeaderboardTop3).twitterUsername
                      : null;

                    const tdClassName = cn(
                      "py-6",
                      isFirstCell &&
                        "relative before:absolute before:top-0 before:left-0 before:h-full before:w-full before:border before:border-border before:border-t-0 before:border-r-0 before:border-b-0 before:pointer-events-none before:bg-transparent before:content-['']",
                      isLastRow &&
                        isFirstCell &&
                        "before:rounded-bl-[48px] before:border-t-0 before:border-b before:border-r-0",
                      !isFirstCell &&
                        !isLastCell &&
                        "relative before:absolute before:top-0 before:left-0 before:h-full before:w-full before:border-0 before:border-border before:pointer-events-none before:bg-transparent before:content-['']",
                      isLastRow &&
                        !isFirstCell &&
                        !isLastCell &&
                        "before:border-t-0 before:border-b before:border-r-0",
                      isLastCell &&
                        "relative before:absolute before:top-0 before:left-0 before:h-full before:w-full before:border before:border-border before:border-t-0 before:border-l-0 before:border-b-0 before:pointer-events-none before:bg-transparent before:content-['']",
                      isLastRow &&
                        isLastCell &&
                        "before:rounded-br-[48px] before:border-t-0 before:border-b before:border-l-0",
                      cellIndex < cellsLength - 1 && "border-r",
                      isLastCell && "border-l",
                      isAmbassadorCell && "cursor-pointer",
                    );

                    return (
                      <td
                        key={cell.id}
                        className={tdClassName}
                        onClick={
                          isAmbassadorCell && username
                            ? () =>
                                window.open(
                                  `https://x.com/${username}`,
                                  "_blank",
                                )
                            : undefined
                        }
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
            {/* Sentinel element for infinite scroll in table */}
            <tr
              ref={tableSentinelRef}
              style={{ height: "1px" }}
              aria-hidden="true"
            />

            {/* Loading indicator for next page */}
            {isFetchingNextPage && (
              <tr>
                <td colSpan={5} className="py-4">
                  <div className="flex justify-center">
                    <Spinner className="h-12 w-12 text-[#9747ff]" />
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }

  // Mobile view (card-based layout)
  return (
    <div className="w-full space-y-4">
      {/* Pinned: My Rank Card (mobile) */}
      {!isLoading && myEntry && (
        <div className="border rounded-xl p-4 text-white bg-white/5 relative">
          <div className="absolute inset-0 rounded-xl ring-2 ring-[#9747FF] pointer-events-none" />
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2">
                <span
                  className={cn(
                    "text-white w-9 h-9 rounded-full flex items-center justify-center font-extrabold",
                    getRankBadgeClasses(myEntry.rank),
                    getRankTextSize(myEntry.rank),
                  )}
                >
                  {myEntry.rank}
                </span>
                {/* Remove medal SVGs as requested */}
              </span>
              <span
                className="text-muted-foreground font-light cursor-pointer"
                onClick={() =>
                  window.open(
                    `https://x.com/${myEntry.twitterUsername}`,
                    "_blank",
                  )
                }
              >
                <span className="inline-flex items-center gap-2">
                  <Image
                    src={`https://unavatar.io/x/${myEntry.twitterUsername}`}
                    alt={myEntry.twitterUsername}
                    width={24}
                    height={24}
                    className="rounded-full object-cover w-6 h-6"
                  />
                  @{myEntry.twitterUsername}
                </span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <div>
              <div className="text-muted-foreground text-xs">Total Actions</div>
              <div className="font-bold">{myEntry.totalActions || 0}</div>
            </div>
            <div>
              <div className="text-muted-foreground text-xs">Total Scores</div>
              <div className="font-bold">
                {myEntry.totalEarnedPoints.toFixed(0)}
              </div>
            </div>
            <div className="col-span-2">
              <div className="text-muted-foreground text-xs">Total Rewards</div>
              <div className="font-bold">
                {formatTokenAmount(
                  myEntry.totalEarnedTokens,
                  campaign.tokenTicker,
                  campaign.rewardCurrency,
                )}{" "}
                <span className="text-muted-foreground font-light text-xs">
                  {getCurrencyDisplay(
                    campaign.tokenTicker,
                    campaign.rewardCurrency,
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
      {isLoading && infiniteLeaderBoard.length === 0 && (
        <div className="flex justify-center items-center py-6">
          <Spinner className="h-12 w-12 text-[#9747ff]" />
        </div>
      )}

      {!isLoading && infiniteLeaderBoard.length === 0 && (
        <Empty className="border-0 py-6">
          <EmptyHeader>
            <EmptyTitle>No participants yet</EmptyTitle>
          </EmptyHeader>
        </Empty>
      )}

      {otherEntries.map((item: LeaderboardTop3) => {
        const rank = item.rank;
        return (
          <div
            key={rank}
            className="border  rounded-xl p-4 text-white bg-white/5"
          >
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-2">
                  <span
                    className={cn(
                      "text-white w-9 h-9 rounded-full flex items-center justify-center font-extrabold",
                      getRankBadgeClasses(rank),
                      getRankTextSize(rank),
                    )}
                  >
                    {rank}
                  </span>
                  {/* Remove medal SVGs as requested */}
                </span>
                <span
                  className="text-muted-foreground font-light cursor-pointer"
                  onClick={() =>
                    window.open(
                      `https://x.com/${item.twitterUsername}`,
                      "_blank",
                    )
                  }
                >
                  <span className="inline-flex items-center gap-2">
                    <Image
                      src={`https://unavatar.io/x/${item.twitterUsername}`}
                      alt={item.twitterUsername}
                      width={24}
                      height={24}
                      className="rounded-full object-cover w-6 h-6"
                    />
                    @{item.twitterUsername}
                  </span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <div>
                <div className="text-muted-foreground text-xs">
                  Total Actions
                </div>
                <div className="font-bold">{item.totalActions || 0}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs">
                  Total Scores
                </div>
                <div className="font-bold">
                  {item.totalEarnedPoints.toFixed(0)}
                </div>
              </div>
              <div className="col-span-2">
                <div className="text-muted-foreground text-xs">
                  Total Rewards
                </div>
                <div className="font-bold">
                  {formatTokenAmount(
                    item.totalEarnedTokens,
                    campaign.tokenTicker,
                    campaign.rewardCurrency,
                  )}{" "}
                  <span className="text-muted-foreground font-light text-xs">
                    {getCurrencyDisplay(
                      campaign.tokenTicker,
                      campaign.rewardCurrency,
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Sentinel element for infinite scroll on mobile */}
      <div ref={sentinelRef} style={{ height: "1px" }} aria-hidden="true" />

      {/* Loading indicator for next page on mobile */}
      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <Spinner className="h-12 w-12 text-[#9747ff]" />
        </div>
      )}
    </div>
  );
}
