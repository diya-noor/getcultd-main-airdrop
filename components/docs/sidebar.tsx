"use client";

import { Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { usePathname } from "next/navigation";
import { DocsByCategory } from "@/lib/docs";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/getcultd",
    icon: <Linkedin />,
  },
  {
    label: "X / Twitter",
    href: "https://x.com/getcultd",
    icon: <Twitter />,
  },
  {
    label: "Telegram",
    href: "https://t.me/getcultd",
    icon: (
      <svg
        fill="#a1a1a1"
        width="24"
        height="24"
        viewBox="0 0 32 32"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M16 0.5c-8.563 0-15.5 6.938-15.5 15.5s6.938 15.5 15.5 15.5c8.563 0 15.5-6.938 15.5-15.5s-6.938-15.5-15.5-15.5zM23.613 11.119l-2.544 11.988c-0.188 0.85-0.694 1.056-1.4 0.656l-3.875-2.856-1.869 1.8c-0.206 0.206-0.381 0.381-0.781 0.381l0.275-3.944 7.181-6.488c0.313-0.275-0.069-0.431-0.482-0.156l-8.875 5.587-3.825-1.194c-0.831-0.262-0.85-0.831 0.175-1.231l14.944-5.763c0.694-0.25 1.3 0.169 1.075 1.219z" />
      </svg>
    ),
  },
];

interface DocsSidebarProps {
  docsByCategory: DocsByCategory;
}

export function DocsSidebar({ docsByCategory }: DocsSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="sticky col-span-3 top-0 left-0 hidden md:flex shrink-0 min-h-screen overflow-y-auto flex-col">
      {/* Social Links */}
      <div className="flex flex-col gap-4 px-3">
        {socialLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-center gap-2 group"
            target="_blank"
          >
            <span className="rounded-md [&_svg]:size-5 text-muted-foreground p-1 border border-muted group-hover:border-primary transition-all duration-300 ease-in-out">
              {link.icon}
            </span>
            <span className="group-hover:text-primary text-xs text-muted-foreground transition-all duration-300 ease-in-out">
              {link.label}
            </span>
          </Link>
        ))}
      </div>

      <div className="flex flex-col gap-6 mt-12">
        {/* Documentation Links */}
        <nav className="flex flex-col gap-4">
          {Object.entries(docsByCategory).map(([category, docs]) => (
            <div key={category} className="flex flex-col gap-2">
              <h3 className="font-medium text-xs text-white capitalize px-3">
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
                      className={`transition-colors p-3 flex items-center gap-2 [&_svg]:size-5 [&_svg]:shrink-0 text-sm ${
                        isActive
                          ? "text-primary bg-[#272728] rounded-lg"
                          : "text-muted-foreground hover:text-primary"
                      }`}
                    >
                      {IconComponent && <IconComponent />}
                      <span className="line-clamp-2">{doc.metadata.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
