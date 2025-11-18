import { getDocBySlug, getAllDocSlugs, getAdjacentDocs } from "@/lib/docs";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TableOfContents } from "@/components/docs/toc";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = getAllDocSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    return {
      title: "Not Found",
    };
  }

  return {
    title: `${doc.metadata.title} - GetCULTD Docs`,
    description: doc.metadata.subtitle || doc.metadata.title,
  };
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  const { prev, next } = getAdjacentDocs(slug);

  return (
    <>
      <article className="col-span-12 md:col-span-9 xl:col-span-7 px-4 md:px-0 pb-12">
        {/* Metadata Header */}
        <div className="mb-8 pb-6">
          <div className="flex flex-col gap-3">
            <span className="text-sm font-semibold text-white capitalize">
              {doc.metadata.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              {doc.metadata.title}
            </h1>
            {doc.metadata.subtitle && (
              <p className="text-lg md:text-xl text-muted-foreground">
                {doc.metadata.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Markdown Content */}
        <div className="prose prose-invert max-w-none">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw, rehypeSlug]}
          >
            {doc.content}
          </ReactMarkdown>
        </div>

        {/* Navigation */}
        <div className="mt-16 pt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {prev ? (
            <Link
              href={`/docs/${prev.slug}`}
              className="flex items-center gap-2 group"
            >
              <ChevronLeft className="size-6 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="font-medium group-hover:text-primary transition-colors line-clamp-1">
                {prev.metadata.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/docs/${next.slug}`}
              className="flex items-center gap-2 group justify-end ml-auto"
            >
              <span className="font-medium group-hover:text-primary transition-colors line-clamp-1 text-right">
                {next.metadata.title}
              </span>
              <ChevronRight className="size-6 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </article>

      {/* Table of Contents */}
      <aside className="hidden xl:block col-span-2">
        <TableOfContents content={doc.content} />
      </aside>
    </>
  );
}
