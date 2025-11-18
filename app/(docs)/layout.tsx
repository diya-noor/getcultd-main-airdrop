import { Metadata } from "next";

export const metadata: Metadata = {
  title: "GetCULTD Docs",
  description: "GetCULTD Docs",
};

export default function DocsRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
