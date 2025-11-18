"use client";
import React from "react";

interface PaginationInfoProps {
  isLoading: boolean;
  paginationFrom: number;
  paginationTo: number;
  totalItems: number;
}

export const PaginationInfo = React.memo(
  ({
    isLoading,
    paginationFrom,
    paginationTo,
    totalItems,
  }: PaginationInfoProps) => {
    return (
      <p className="text-xs sm:text-sm text-gray-600 px-2">
        {isLoading ? (
          "Loading..."
        ) : (
          <>
            {paginationFrom}-{paginationTo} out of {totalItems} in this list
          </>
        )}
      </p>
    );
  },
);

PaginationInfo.displayName = "PaginationInfo";
