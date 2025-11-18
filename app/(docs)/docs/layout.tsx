import { getAllDocs } from "@/lib/docs";
import { DocsLayoutClient } from "@/components/docs/docs-layout-client";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const docsByCategory = getAllDocs();

  return (
    <DocsLayoutClient docsByCategory={docsByCategory}>
      {children}
    </DocsLayoutClient>
  );
}
