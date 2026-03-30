import { BottomNav } from "@/components/layout/BottomNav";
import { OfflineIndicator } from "@/components/layout/OfflineIndicator";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <OfflineIndicator />
      <main className="mx-auto max-w-app min-h-screen">{children}</main>
      <BottomNav />
    </>
  );
}
