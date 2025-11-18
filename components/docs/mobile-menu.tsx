"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import Link from "next/link";
import { DocsByCategory } from "@/lib/docs";
import * as LucideIcons from "lucide-react";
import { usePathname } from "next/navigation";

interface MobileMenuProps {
  docsByCategory: DocsByCategory;
}

export function MobileMenu({ docsByCategory }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <button className="md:hidden p-2 hover:bg-muted rounded-md transition-colors">
          <Menu className="w-6 h-6 text-white" />
          <span className="sr-only">Open menu</span>
        </button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="max-h-[80vh] overflow-y-auto p-6">
          <div className="flex items-center justify-between mb-6">
            <DrawerTitle className="text-lg font-semibold sr-only">
              Documentation
            </DrawerTitle>
          </div>

          <nav className="flex flex-col gap-6">
            {Object.entries(docsByCategory).map(([category, docs]) => (
              <div key={category} className="flex flex-col gap-2">
                <h3 className="font-medium text-sm text-white px-3 capitalize">
                  {category.replace(/_/g, " ")}
                </h3>
                <div className="flex flex-col gap-1">
                  {docs.map((doc) => {
                    const IconComponent = doc.metadata.icon
                      ? (LucideIcons as unknown as Record<string, React.FC>)[
                          doc.metadata.icon
                        ]
                      : null;

                    const isActive = pathname === `/docs/${doc.slug}`;

                    return (
                      <Link
                        key={doc.slug}
                        href={`/docs/${doc.slug}`}
                        onClick={() => setOpen(false)}
                        className={`transition-colors p-3 flex items-start gap-2 [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:mt-0.5 rounded-lg ${
                          isActive
                            ? "text-primary bg-[#272728]"
                            : "text-muted-foreground hover:text-primary"
                        }`}
                      >
                        {IconComponent && <IconComponent />}
                        <span className="line-clamp-2">
                          {doc.metadata.title}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
