import { Metadata } from "next";
import {
  MarkdownPage,
  generateMarkdownMetadata,
} from "@/components/legal/markdown-page";

export async function generateMetadata(): Promise<Metadata> {
  return generateMarkdownMetadata("terms.md", "app/(legal)/terms");
}

export default function TermsPage() {
  return <MarkdownPage filePath="terms.md" basePath="app/(legal)/terms" />;
}
