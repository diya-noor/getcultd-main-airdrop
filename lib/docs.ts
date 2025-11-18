import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface DocMetadata {
  title: string;
  subtitle?: string;
  category: string;
  order?: number;
  icon?: string;
}

export interface DocFile {
  slug: string;
  category: string;
  metadata: DocMetadata;
  content: string;
}

export interface DocsByCategory {
  [category: string]: DocFile[];
}

// Define category order (categories not listed will appear at the end)
const CATEGORY_ORDER = ["overview", "protocol", "getting_started", "resources"];

const docsDirectory = path.join(process.cwd(), "docs");

export function getAllDocs(): DocsByCategory {
  const categories = fs.readdirSync(docsDirectory);
  const docsByCategory: DocsByCategory = {};

  categories.forEach((category) => {
    const categoryPath = path.join(docsDirectory, category);
    const stat = fs.statSync(categoryPath);

    if (stat.isDirectory()) {
      const files = fs.readdirSync(categoryPath);
      const docs: DocFile[] = [];

      files.forEach((file) => {
        if (file.endsWith(".md")) {
          const slug = file.replace(/\.md$/, "");
          const fullPath = path.join(categoryPath, file);
          const fileContents = fs.readFileSync(fullPath, "utf8");
          const { data, content } = matter(fileContents);

          docs.push({
            slug,
            category,
            metadata: {
              title: data.title || slug,
              subtitle: data.subtitle,
              category: data.category || category,
              order: data.order || 0,
              icon: data.icon,
            },
            content,
          });
        }
      });

      // Sort docs within category by order
      docs.sort((a, b) => (a.metadata.order || 0) - (b.metadata.order || 0));
      docsByCategory[category] = docs;
    }
  });

  // Sort categories by defined order
  const sortedDocsByCategory: DocsByCategory = {};
  const categoryKeys = Object.keys(docsByCategory);

  // First add categories in defined order
  CATEGORY_ORDER.forEach((category) => {
    if (docsByCategory[category]) {
      sortedDocsByCategory[category] = docsByCategory[category];
    }
  });

  // Then add any remaining categories
  categoryKeys.forEach((category) => {
    if (!sortedDocsByCategory[category]) {
      sortedDocsByCategory[category] = docsByCategory[category];
    }
  });

  return sortedDocsByCategory;
}

export function getDocBySlug(slug: string): DocFile | null {
  const allDocs = getAllDocs();

  for (const category in allDocs) {
    const doc = allDocs[category].find((d) => d.slug === slug);
    if (doc) {
      return doc;
    }
  }

  return null;
}

export function getAllDocSlugs(): string[] {
  const allDocs = getAllDocs();
  const slugs: string[] = [];

  for (const category in allDocs) {
    allDocs[category].forEach((doc) => {
      slugs.push(doc.slug);
    });
  }

  return slugs;
}

export interface NavigationDocs {
  prev: DocFile | null;
  next: DocFile | null;
}

export function getAdjacentDocs(currentSlug: string): NavigationDocs {
  const allDocs = getAllDocs();
  const flatDocs: DocFile[] = [];

  // Flatten all docs into a single array maintaining order
  for (const category in allDocs) {
    flatDocs.push(...allDocs[category]);
  }

  // Find current doc index
  const currentIndex = flatDocs.findIndex((doc) => doc.slug === currentSlug);

  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: currentIndex > 0 ? flatDocs[currentIndex - 1] : null,
    next:
      currentIndex < flatDocs.length - 1 ? flatDocs[currentIndex + 1] : null,
  };
}
