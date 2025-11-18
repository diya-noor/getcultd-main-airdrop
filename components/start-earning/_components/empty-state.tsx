"use client";
import { Spinner } from "@/components/ui/spinner";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import React from "react";

interface EmptyStateProps {
  searchTerm?: string;
  isLoading?: boolean;
}

export const EmptyState = React.memo(
  ({ searchTerm, isLoading }: EmptyStateProps) => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center py-12">
          <Spinner className="h-12 w-12 text-[#9747ff]" />
        </div>
      );
    }

    if (searchTerm) {
      return (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No campaigns found</EmptyTitle>
            <EmptyDescription>
              No campaigns match your search for &apos;{searchTerm}&apos;
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      );
    }

    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>No campaigns available</EmptyTitle>
          <EmptyDescription>Check back later for new campaigns</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  },
);

EmptyState.displayName = "EmptyState";
