"use client";
import { useState, useCallback } from "react";

// Hooks and state
import { useGetCampaigns, useGetAllCampaigns } from "@/hooks/get-campaigns";
import { useAirdropModalStore } from "@/stores/airdrop-modal";
import { useGetMeCampaigns } from "@/hooks/get-me-campaigns";

// Components
import { SearchBar } from "./search-bar";
import { PaginationInfo } from "./pagination-info";
import { CampaignTable } from "./campaign-table";
import { CampaignMobileView } from "./campaign-mobile-view";
import { PaginationControls } from "./pagination-controls";
import { ErrorBoundary } from "./error-boundary";

// Hooks
import { useCampaignData } from "./use-campaign-data";
import { useCampaignHelpers } from "./use-campaign-helpers";
import { useDebouncedSearch } from "./use-debounced-search";

export default function ProjectTable() {
  const [page, setPage] = useState(1);
  const { searchTerm, debouncedSearchTerm, handleSearchChange, isSearching } =
    useDebouncedSearch();
  const pageSize = 10;

  const { setIsOpen, setCampaignId, setCampaignName } = useAirdropModalStore();
  const { data, isLoading, isError, error } = useGetCampaigns(page, pageSize);
  const { data: allCampaignsData } = useGetAllCampaigns({
    enabled: searchTerm !== "",
  });
  const { data: meCampaigns } = useGetMeCampaigns();

  const participantCampaigns = meCampaigns?.data || [];
  const campaigns = data?.data ?? [];
  const allCampaigns = allCampaignsData?.data ?? [];
  const pagination = data?.metadata?.pagination;

  // Use custom hooks for data processing and helpers
  const { searchPaginatedCampaigns, filteredCampaigns } = useCampaignData(
    debouncedSearchTerm, // Use debounced search term for filtering
    page,
    pageSize,
    campaigns,
    allCampaigns,
  );

  const campaignHelpers = useCampaignHelpers(
    participantCampaigns,
    setIsOpen,
    setCampaignId,
    setCampaignName,
  );

  // Pagination calculations
  const currentPage = pagination?.page ?? page;
  const totalPages = debouncedSearchTerm
    ? Math.ceil(filteredCampaigns.length / pageSize)
    : Math.ceil((pagination?.total ?? 0) / (pagination?.pageSize ?? pageSize));

  const totalItems = debouncedSearchTerm
    ? filteredCampaigns.length
    : (pagination?.total ?? 0);
  const paginationFrom = debouncedSearchTerm
    ? (page - 1) * pageSize + (filteredCampaigns.length > 0 ? 1 : 0)
    : (currentPage - 1) * pageSize + ((pagination?.total ?? 0) > 0 ? 1 : 0);
  const paginationTo = debouncedSearchTerm
    ? Math.min(page * pageSize, filteredCampaigns.length)
    : Math.min(currentPage * pageSize, pagination?.total ?? 0);

  // Event handlers
  const handleNextPage = useCallback(
    () => setPage(Math.min(page + 1, totalPages)),
    [page, totalPages],
  );
  const handlePreviousPage = useCallback(
    () => setPage(Math.max(page - 1, 1)),
    [page],
  );

  // Reset page when search term changes
  const handleSearchChangeWithReset = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handleSearchChange(e);
      setPage(1);
    },
    [handleSearchChange],
  );

  return (
    <ErrorBoundary>
      <>
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={handleSearchChangeWithReset}
          isSearching={isSearching}
        />

        <div className="flex flex-col gap-4 my-4 pb-6 w-full overflow-x-auto">
          <PaginationInfo
            isLoading={isLoading}
            paginationFrom={paginationFrom}
            paginationTo={paginationTo}
            totalItems={totalItems}
          />

          <CampaignTable
            campaigns={searchPaginatedCampaigns}
            isLoading={isLoading}
            isError={isError}
            error={error}
            searchTerm={debouncedSearchTerm}
            onCampaignClick={campaignHelpers.handleCampaignClick}
            {...campaignHelpers}
          />

          <CampaignMobileView
            campaigns={searchPaginatedCampaigns}
            isLoading={isLoading}
            isError={isError}
            error={error}
            searchTerm={debouncedSearchTerm}
            onCampaignClick={campaignHelpers.handleCampaignClick}
            {...campaignHelpers}
          />

          <PaginationControls
            page={page}
            totalPages={totalPages}
            totalItems={totalItems}
            isLoading={isLoading}
            onPreviousPage={handlePreviousPage}
            onNextPage={handleNextPage}
          />
        </div>
      </>
    </ErrorBoundary>
  );
}
