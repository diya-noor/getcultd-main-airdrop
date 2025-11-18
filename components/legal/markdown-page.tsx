import { readFileSync } from "fs";
import { join } from "path";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import { Metadata } from "next";

interface MarkdownPageProps {
  filePath: string;
  basePath?: string;
}

export async function generateMarkdownMetadata(
  filePath: string,
  basePath?: string,
): Promise<Metadata> {
  const fullPath = basePath
    ? join(process.cwd(), basePath, filePath)
    : join(process.cwd(), filePath);
  const fileContents = readFileSync(fullPath, "utf-8");
  const { data } = matter(fileContents);

  return {
    title: `${data.title} - GetCULTD`,
    description: data.subtitle || data.title,
  };
}

export function MarkdownPage({ filePath, basePath }: MarkdownPageProps) {
  const fullPath = basePath
    ? join(process.cwd(), basePath, filePath)
    : join(process.cwd(), filePath);
  const fileContents = readFileSync(fullPath, "utf-8");
  const { data, content } = matter(fileContents);

  return (
    <article className="w-full">
      {/* Header */}
      <div className="mb-8 pb-6 border-b border-muted/30">
        <div className="flex flex-col gap-3">
          {data.category && (
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              {data.category}
            </span>
          )}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            {data.title}
          </h1>
          {data.subtitle && (
            <p className="text-lg md:text-xl text-muted-foreground">
              {data.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Markdown Content */}
      <div className="prose prose-invert prose-lg max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw, rehypeSlug]}
        >
          {content}
        </ReactMarkdown>
      </div>
    </article>
  );
}
