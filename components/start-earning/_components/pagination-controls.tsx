"use client";
import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaginationControlsProps {
  page: number;
  totalPages: number;
  totalItems: number;
  isLoading: boolean;
  onPreviousPage: () => void;
  onNextPage: () => void;
}

export const PaginationControls = React.memo(
  ({
    page,
    totalPages,
    totalItems,
    isLoading,
    onPreviousPage,
    onNextPage,
  }: PaginationControlsProps) => {
    return (
      <div className="flex w-full items-center justify-end gap-2 px-2">
        <Button
          variant="outline"
          size="icon"
          data-testid="arrow-left"
          onClick={onPreviousPage}
          disabled={page === 1 || isLoading}
        >
          <ArrowLeft />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onNextPage}
          data-testid="arrow-right"
          disabled={totalItems === 0 || page === totalPages || isLoading}
        >
          <ArrowRight />
        </Button>
      </div>
    );
  },
);

PaginationControls.displayName = "PaginationControls";
