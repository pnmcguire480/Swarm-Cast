"use client";

import { Award, Home, Map as MapIcon, Mic, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/inspect", label: "Inspect", icon: Mic },
  { href: "/map", label: "Map", icon: MapIcon },
  { href: "/certify", label: "Certify", icon: Award },
  { href: "/more", label: "More", icon: MoreHorizontal },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-stone-200 bg-white">
      <div className="mx-auto flex max-w-app items-center justify-around">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium transition-colors ${
                isActive ? "text-amber-600" : "text-stone-500 hover:text-stone-700"
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 1.5} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
