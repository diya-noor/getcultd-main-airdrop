import { LegalHeader } from "@/components/legal/header";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <LegalHeader />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        {children}
      </main>
    </div>
  );
}
