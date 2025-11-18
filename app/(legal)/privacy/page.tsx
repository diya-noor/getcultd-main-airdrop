import { Metadata } from "next";
import {
  MarkdownPage,
  generateMarkdownMetadata,
} from "@/components/legal/markdown-page";

export async function generateMetadata(): Promise<Metadata> {
  return generateMarkdownMetadata("privacy.md", "app/(legal)/privacy");
}

export default function PrivacyPage() {
  return <MarkdownPage filePath="privacy.md" basePath="app/(legal)/privacy" />;
}
