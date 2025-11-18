import { Users, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TabNavigationProps {
  activeTab: "users" | "projects";
  onTabChange: (tab: "users" | "projects") => void;
}

export function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  return (
    <div className="flex bg-gray-900/30 rounded-lg p-1">
      <button
        onClick={() => onTabChange("users")}
        className={cn(
          "flex-1 px-4 py-3 sm:py-2 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2",
          activeTab === "users"
            ? "bg-gray-700 text-white"
            : "text-gray-400 hover:text-white",
        )}
      >
        <Users className="h-4 w-4" />
        <span className="hidden sm:inline">dApp Users</span>
        <span className="sm:hidden">Users</span>
      </button>
      <button
        onClick={() => onTabChange("projects")}
        className={cn(
          "flex-1 px-4 py-3 sm:py-2 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2",
          activeTab === "projects"
            ? "bg-gray-700 text-white"
            : "text-gray-400 hover:text-white",
        )}
      >
        <Building2 className="h-4 w-4" />
        <span className="hidden sm:inline">Web3 Projects</span>
        <span className="sm:hidden">Projects</span>
      </button>
    </div>
  );
}
