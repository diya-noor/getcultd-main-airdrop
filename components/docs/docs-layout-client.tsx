"use client";

import { DocsHeader } from "@/components/docs/header";
import { DocsSidebar } from "@/components/docs/sidebar";
import { Search, SearchRef } from "@/components/docs/search";
import { DocsByCategory } from "@/lib/docs";
import { useRef } from "react";

interface DocsLayoutClientProps {
  children: React.ReactNode;
  docsByCategory: DocsByCategory;
}

export function DocsLayoutClient({
  children,
  docsByCategory,
}: DocsLayoutClientProps) {
  const searchRef = useRef<SearchRef>(null);

  return (
    <div className="flex flex-col min-h-screen">
      <DocsHeader
        docsByCategory={docsByCategory}
        onSearchClick={() => searchRef.current?.open()}
      />
      <main className="grid grid-cols-12 container mx-auto gap-8 py-8 flex-1">
        <DocsSidebar docsByCategory={docsByCategory} />
        {children}
      </main>
      <Search ref={searchRef} docsByCategory={docsByCategory} />
    </div>
  );
}
