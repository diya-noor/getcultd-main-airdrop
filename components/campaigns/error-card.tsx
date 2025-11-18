import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export function ErrorCard({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="p-4 border border-red-500/30 rounded-lg bg-[rgba(255,0,0,0.03)] text-center">
      <AlertCircle className="mx-auto mb-4 h-12 w-12 text-red-500" />
      <h3 className="text-lg font-semibold text-white mb-2">
        Something went wrong
      </h3>
      <p className="text-gray-400 mb-4">{message}</p>
      <Button
        onClick={onRetry}
        variant="outline"
        className="border-red-500/30 text-red-400 hover:bg-red-500/10"
      >
        Try again
      </Button>
    </div>
  );
}
