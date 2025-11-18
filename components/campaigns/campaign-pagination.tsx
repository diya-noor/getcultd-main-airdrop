import { Button } from "@/components/ui/button";

export function CampaignPagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPreviousPage,
  onNextPage,
}: {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPreviousPage: () => void;
  onNextPage: () => void;
}) {
  const paginationFrom = (page - 1) * pageSize + (totalItems > 0 ? 1 : 0);
  const paginationTo = Math.min(page * pageSize, totalItems);

  return (
    <div className="flex justify-between items-center mt-4 px-2">
      <p className="text-xs sm:text-sm text-gray-400">
        {paginationFrom}-{paginationTo} out of {totalItems}
      </p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onPreviousPage}
          disabled={page === 1}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onNextPage}
          disabled={totalItems === 0 || page === totalPages}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
