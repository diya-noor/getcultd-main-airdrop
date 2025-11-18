"use client";

import Link from "next/link";
import { SearchIcon } from "lucide-react";
import { Kbd, KbdGroup } from "../ui/kbd";
import { DocsByCategory } from "@/lib/docs";
import { MobileMenu } from "./mobile-menu";

interface DocsHeaderProps {
  docsByCategory: DocsByCategory;
  onSearchClick: () => void;
}

export function DocsHeader({ docsByCategory, onSearchClick }: DocsHeaderProps) {
  return (
    <header className="h-16 w-full border-b">
      <div className="container mx-auto h-full flex items-center gap-4 justify-between relative px-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="shrink-0">
            <h1 className="text-xl md:text-2xl font-bold">
              Get<span className="text-[#9844fc]">CULTD</span>
            </h1>
          </Link>
        </div>

        <button
          onClick={onSearchClick}
          className="flex-1 md:absolute md:left-1/2 md:-translate-x-1/2 w-full max-w-[150px] sm:max-w-md lg:max-w-lg"
        >
          <div className="w-full flex items-center gap-2 px-3 py-2 border border-muted rounded-lg hover:border-primary/50 transition-colors text-left bg-background">
            <SearchIcon className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground flex-1">Search</span>
            <div className="hidden sm:flex items-center gap-1">
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </div>
          </div>
        </button>
        <MobileMenu docsByCategory={docsByCategory} />
      </div>
    </header>
  );
}
