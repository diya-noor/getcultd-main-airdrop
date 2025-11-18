"use client";

import { useMemo } from "react";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface TocProps {
  content: string;
}

export function TableOfContents({ content }: TocProps) {
  const headings = useMemo<TocItem[]>(() => {
    const lines = content.split("\n");
    const tocItems: TocItem[] = [];
    const idCounts: Record<string, number> = {};

    lines.forEach((line) => {
      const match = line.match(/^(#{2,3})\s+(.+)$/);
      if (match) {
        const level = match[1].length;
        const text = match[2];
        let id = text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");

        if (idCounts[id] !== undefined) {
          idCounts[id]++;
          id = `${id}-${idCounts[id]}`;
        } else {
          idCounts[id] = 0;
        }

        tocItems.push({ id, text, level });
      }
    });

    return tocItems;
  }, [content]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav className="hidden xl:block sticky top-20 h-fit max-h-[calc(100vh-6rem)] overflow-y-auto">
      <div className="text-sm font-semibold mb-4 text-white">On this page</div>
      <ul className="space-y-2 pr-4 border-l border-muted">
        {headings.map((heading, index) => (
          <li
            key={`${heading.id}-${index}`}
            style={{ paddingLeft: `${(heading.level - 2) * 12 + 16}px` }}
            className="relative"
          >
            <a
              href={`#${heading.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(heading.id)?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="block py-1 text-sm text-muted-foreground hover:text-foreground transition-all"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
