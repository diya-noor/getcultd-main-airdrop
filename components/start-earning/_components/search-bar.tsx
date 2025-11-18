"use client";
import React from "react";
import Search from "@/components/icons/search";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isSearching?: boolean;
}

export const SearchBar = React.memo(
  ({ searchTerm, onSearchChange, isSearching = false }: SearchBarProps) => {
    return (
      <div className="w-full max-w-xs sm:max-w-sm mx-auto z-10 relative gap-2 flex items-center text-white justify-center px-4 sm:pl-6 sm:pr-24 py-3 sm:py-4 shadow-custom-inner border border-muted/30 rounded-full bg-[linear-gradient(90deg,_rgba(255,_255,_255,_0.03)_0%,_rgba(206,_206,_206,_0.05)_48.5%,_rgba(153,_153,_153,_0.06)_100%)]">
        <Search />
        <Input
          className="p-0 bg-none border-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
          type="text"
          value={searchTerm}
          onChange={onSearchChange}
          placeholder="Search by Name or @Handle"
        />
        {isSearching && (
          <div className="absolute right-4 flex items-center">
            <Spinner className="size-6 text-[#9747ff]" />
          </div>
        )}
      </div>
    );
  },
);

SearchBar.displayName = "SearchBar";
