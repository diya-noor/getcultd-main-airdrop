import { getAllDocs } from "@/lib/docs";
import { redirect } from "next/navigation";

export default function DocsPage() {
  const docsByCategory = getAllDocs();

  // Find the first doc (lowest order number)
  let firstDoc = null;
  for (const category in docsByCategory) {
    const docs = docsByCategory[category];
    if (docs.length > 0) {
      if (!firstDoc || docs[0].metadata.order! < firstDoc.metadata.order!) {
        firstDoc = docs[0];
      }
    }
  }

  // Redirect to the first doc
  if (firstDoc) {
    redirect(`/docs/${firstDoc.slug}`);
  }

  return <div className="col-span-6">No documentation available</div>;
}
