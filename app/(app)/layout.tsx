import { Sidebar } from "@/components/sidebar";
import { EarningHeader } from "@/components/ui/earning-header";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <EarningHeader />
        {children}
      </div>
    </div>
  );
}
