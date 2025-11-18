"use client";

import {
  useEffect,
  useState,
  useCallback,
  forwardRef,
  useImperativeHandle,
  useMemo,
} from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { DocsByCategory } from "@/lib/docs";
import { FileText } from "lucide-react";
import { DialogTitle } from "../ui/dialog";

interface SearchProps {
  docsByCategory: DocsByCategory;
}

export interface SearchRef {
  open: () => void;
}

interface SearchableDoc {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  content: string;
  searchText: string;
}

export const Search = forwardRef<SearchRef, SearchProps>(
  ({ docsByCategory }, ref) => {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const router = useRouter();

    useImperativeHandle(ref, () => ({
      open: () => setOpen(true),
    }));

    useEffect(() => {
      const down = (e: KeyboardEvent) => {
        if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
          e.preventDefault();
          setOpen((open) => !open);
        }
      };

      document.addEventListener("keydown", down);
      return () => document.removeEventListener("keydown", down);
    }, []);

    const handleSelect = useCallback(
      (slug: string) => {
        setOpen(false);
        setSearch("");
        router.push(`/docs/${slug}`);
      },
      [router],
    );

    // Flatten and prepare searchable docs
    const searchableDocs = useMemo(() => {
      const docs: SearchableDoc[] = [];
      Object.entries(docsByCategory).forEach(([category, categoryDocs]) => {
        categoryDocs.forEach((doc) => {
          docs.push({
            slug: doc.slug,
            title: doc.metadata.title,
            subtitle: doc.metadata.subtitle || "",
            category,
            content: doc.content,
            searchText:
              `${doc.metadata.title} ${doc.metadata.subtitle || ""} ${doc.content}`.toLowerCase(),
          });
        });
      });
      return docs;
    }, [docsByCategory]);

    // Filter docs based on search query
    const filteredDocs = useMemo(() => {
      if (!search.trim()) {
        return searchableDocs;
      }

      const query = search.toLowerCase().trim();
      const results = searchableDocs
        .map((doc) => {
          let score = 0;

          // Title match (highest priority)
          if (doc.title.toLowerCase().includes(query)) {
            score += 100;
            // Exact match bonus
            if (doc.title.toLowerCase() === query) {
              score += 50;
            }
          }

          // Subtitle match
          if (doc.subtitle.toLowerCase().includes(query)) {
            score += 50;
          }

          // Content match
          if (doc.content.toLowerCase().includes(query)) {
            score += 10;
            // Multiple occurrences bonus
            const matches = doc.content.toLowerCase().split(query).length - 1;
            score += Math.min(matches * 2, 20);
          }

          return { doc, score };
        })
        .filter((result) => result.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((result) => result.doc);

      return results;
    }, [search, searchableDocs]);

    // Group filtered docs by category
    const groupedResults = useMemo(() => {
      const groups: Record<string, SearchableDoc[]> = {};
      filteredDocs.forEach((doc) => {
        if (!groups[doc.category]) {
          groups[doc.category] = [];
        }
        groups[doc.category].push(doc);
      });
      return groups;
    }, [filteredDocs]);

    // Get content preview with matching context
    const getContentPreview = useCallback((content: string, query: string) => {
      if (!query.trim()) return "";

      const lowerContent = content.toLowerCase();
      const lowerQuery = query.toLowerCase();
      const index = lowerContent.indexOf(lowerQuery);

      if (index === -1) return "";

      const start = Math.max(0, index - 40);
      const end = Math.min(content.length, index + query.length + 40);
      let preview = content.slice(start, end);

      if (start > 0) preview = "..." + preview;
      if (end < content.length) preview = preview + "...";

      return preview;
    }, []);

    return (
      <CommandDialog open={open} onOpenChange={setOpen}>
        <DialogTitle className="sr-only">Search</DialogTitle>
        <CommandInput
          placeholder="Search documentation..."
          value={search}
          onValueChange={setSearch}
        />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {Object.entries(groupedResults).map(([category, docs]) => (
            <CommandGroup key={category} heading={category.replace(/_/g, " ")}>
              {docs.map((doc) => {
                const preview = getContentPreview(doc.content, search);
                return (
                  <CommandItem
                    key={doc.slug}
                    value={doc.searchText}
                    onSelect={() => handleSelect(doc.slug)}
                    className="flex items-start gap-2 cursor-pointer py-3"
                  >
                    <FileText className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                    <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                      <span className="font-medium">{doc.title}</span>
                      {doc.subtitle && (
                        <span className="text-xs text-muted-foreground line-clamp-1">
                          {doc.subtitle}
                        </span>
                      )}
                      {preview && search.trim() && (
                        <span className="text-xs text-muted-foreground/80 line-clamp-2 mt-1">
                          {preview}
                        </span>
                      )}
                    </div>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    );
  },
);

Search.displayName = "Search";
