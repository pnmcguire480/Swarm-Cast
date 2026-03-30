"use client";

import { useOffline } from "@/hooks/useOffline";
import { WifiOff } from "lucide-react";

export function OfflineIndicator() {
  const { isOnline, pendingCount } = useOffline();

  if (isOnline && pendingCount === 0) return null;

  return (
    <div className="fixed left-0 right-0 top-0 z-50 bg-stone-800 px-4 py-2 text-center text-sm text-white">
      <div className="mx-auto flex max-w-app items-center justify-center gap-2">
        {!isOnline && (
          <>
            <WifiOff size={16} aria-hidden="true" />
            <span>You&apos;re offline — data is saved on your device</span>
          </>
        )}
        {isOnline && pendingCount > 0 && (
          <span>
            Syncing {pendingCount} item{pendingCount > 1 ? "s" : ""}...
          </span>
        )}
      </div>
    </div>
  );
}
