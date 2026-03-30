"use client";

import { Card } from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/client";
import { BookOpen, LogOut, Settings, Shield } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const MENU_ITEMS = [
  { href: "/profile", label: "Profile & Settings", icon: Settings },
  { href: "/data", label: "DataBridge (Research)", icon: BookOpen },
  { href: "/feed", label: "Community Feed", icon: Shield },
] as const;

export default function MorePage() {
  const router = useRouter();
  const supabase = createClient();

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <div className="p-6 pb-24">
      <h1 className="mb-6 text-2xl font-bold text-stone-900">More</h1>

      <div className="space-y-2">
        {MENU_ITEMS.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href}>
            <Card interactive>
              <div className="flex items-center gap-3">
                <Icon size={20} className="text-stone-500" aria-hidden="true" />
                <span className="font-medium text-stone-900">{label}</span>
              </div>
            </Card>
          </Link>
        ))}

        <button type="button" onClick={handleSignOut} className="w-full">
          <Card interactive>
            <div className="flex items-center gap-3">
              <LogOut size={20} className="text-red-500" aria-hidden="true" />
              <span className="font-medium text-red-600">Sign out</span>
            </div>
          </Card>
        </button>
      </div>
    </div>
  );
}
