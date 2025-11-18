import { Metadata } from "next";
import {
  MarkdownPage,
  generateMarkdownMetadata,
} from "@/components/legal/markdown-page";

export async function generateMetadata(): Promise<Metadata> {
  return generateMarkdownMetadata("disclaimer.md", "app/(legal)/disclaimer");
}

export default function DisclaimerPage() {
  return (
    <MarkdownPage filePath="disclaimer.md" basePath="app/(legal)/disclaimer" />
  );
}
